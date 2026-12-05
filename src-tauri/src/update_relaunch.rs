use std::path::{Path, PathBuf};

const MARKER_FILE: &str = "relaunch-after-update";

fn marker_path(app_data_dir: &Path) -> PathBuf {
    app_data_dir.join(MARKER_FILE)
}

/// Record that the next launch of `version` is the relaunch after Install
/// and restart.
pub fn mark(app_data_dir: &Path, version: &str) -> std::io::Result<()> {
    std::fs::create_dir_all(app_data_dir)?;
    std::fs::write(marker_path(app_data_dir), version)
}

/// Start the installed bundle as a new instance through Launch Services,
/// then exit. `open -n` because the old instance is still alive: without
/// `-n` Launch Services would activate it instead of launching the new one.
/// Falls back to Tauri's restart, which cannot report a failed spawn, only
/// when `open` itself cannot be started (for example, outside a `.app`).
pub fn relaunch(app: &tauri::AppHandle) {
    let launched = app_bundle_path().is_some_and(|bundle| {
        std::process::Command::new("/usr/bin/open")
            .arg("-n")
            .arg(bundle)
            .status()
            .is_ok_and(|status| status.success())
    });
    if launched {
        app.exit(0);
    } else {
        app.restart();
    }
}

fn app_bundle_path() -> Option<PathBuf> {
    // <bundle>.app/Contents/MacOS/<binary>
    let exe = std::env::current_exe().ok()?;
    let bundle = exe.ancestors().nth(3)?;
    crate::notification::is_app_bundle_path(bundle).then(|| bundle.to_path_buf())
}

/// Whether this launch of `version` is the relaunch after Install and
/// restart. Always consumes the marker, so only the first launch sees it,
/// and one left by a relaunch that never happened is not mistaken for this
/// update's.
pub fn take(app_data_dir: &Path, version: &str) -> bool {
    let path = marker_path(app_data_dir);
    let marked = std::fs::read_to_string(&path).is_ok_and(|marked| marked == version);
    let _ = std::fs::remove_file(path);
    marked
}

#[cfg(test)]
mod tests {
    use super::*;
    use std::time::{SystemTime, UNIX_EPOCH};

    fn temp_dir() -> std::path::PathBuf {
        let dir = std::env::temp_dir().join(format!(
            "focus-time-update-relaunch-{}",
            SystemTime::now()
                .duration_since(UNIX_EPOCH)
                .unwrap()
                .as_nanos()
        ));
        std::fs::create_dir_all(&dir).unwrap();
        dir
    }

    #[test]
    fn ordinary_launch_is_not_a_relaunch_after_update() {
        let dir = temp_dir();
        assert!(!take(&dir, "2.0.0"));
        let _ = std::fs::remove_dir_all(dir);
    }

    #[test]
    fn relaunch_after_update_is_seen_once() {
        let dir = temp_dir();
        mark(&dir, "2.0.0").unwrap();
        assert!(take(&dir, "2.0.0"));
        assert!(!take(&dir, "2.0.0"));
        let _ = std::fs::remove_dir_all(dir);
    }

    #[test]
    fn leftover_marker_from_another_update_is_ignored_and_cleared() {
        let dir = temp_dir();
        mark(&dir, "2.0.0").unwrap();
        assert!(!take(&dir, "2.1.0"));
        assert!(!take(&dir, "2.0.0"));
        let _ = std::fs::remove_dir_all(dir);
    }
}
