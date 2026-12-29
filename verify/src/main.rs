//! comi-verify: check that a downloaded Comi installer is the file GitHub
//! published, by its SHA-256.
//!
//! ```text
//! comi-verify Comi_0.3.1_x64-setup.exe
//! comi-verify Comi_0.3.1_x64-setup.exe sha256:e4343e76...
//! ```
//!
//! With one argument it prints the file's SHA-256. With two it compares it
//! with the digest shown next to the file on the release page, and exits
//! with 0 on a match and 1 otherwise. No network, no dependencies.

use std::fs::File;
use std::io::{self, Read};
use std::process::ExitCode;

mod sha256;

fn hash_file(path: &str) -> io::Result<String> {
    let mut file = File::open(path)?;
    let mut hasher = sha256::Sha256::new();
    let mut buf = vec![0u8; 64 * 1024];
    loop {
        let n = file.read(&mut buf)?;
        if n == 0 {
            break;
        }
        hasher.update(&buf[..n]);
    }
    Ok(sha256::hex(&hasher.finish()))
}

/// "sha256:ABC…", "abc…" or with spaces: the bare lowercase hex.
fn clean(expected: &str) -> String {
    let s = expected.trim();
    let s = s.strip_prefix("sha256:").unwrap_or(s);
    s.chars().filter(|c| !c.is_whitespace()).collect::<String>().to_lowercase()
}

fn main() -> ExitCode {
    let args: Vec<String> = std::env::args().skip(1).collect();
    let (path, expected) = match args.as_slice() {
        [path] => (path, None),
        [path, expected] => (path, Some(clean(expected))),
        _ => {
            eprintln!("usage: comi-verify <installer.exe> [sha256]");
            return ExitCode::from(2);
        }
    };
    let actual = match hash_file(path) {
        Ok(h) => h,
        Err(e) => {
            eprintln!("could not read {path}: {e}");
            return ExitCode::from(2);
        }
    };
    match expected {
        None => {
            println!("sha256:{actual}");
            ExitCode::SUCCESS
        }
        Some(want) if want == actual => {
            println!("OK: {path} is the published file.");
            ExitCode::SUCCESS
        }
        Some(want) => {
            println!("MISMATCH: do not run {path}.");
            println!("  expected sha256:{want}");
            println!("  got      sha256:{actual}");
            ExitCode::FAILURE
        }
    }
}

#[cfg(test)]
mod tests {
    use super::clean;

    #[test]
    fn digests_are_cleaned() {
        assert_eq!(clean(" sha256:AB cd\n"), "abcd");
        assert_eq!(clean("abcd"), "abcd");
    }
}
