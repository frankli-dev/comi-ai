<p align="center">
  <img src="docs/assets/banner.png" alt="Comi: your smart dog for the working day. Encrypted, local-first, AI-assisted, smart." width="100%">
</p>

# Comi

**Your smart dog called Comi. Local-first, encrypted, AI-assisted.**

Comi is the all-in-one place for developers on Windows. It counts your working day by project, writes your daily summary, keeps your to dos and reminders on a hotkey, and holds your keys, servers, accounts and people in one encrypted folder. Nothing goes to the cloud: the AI runs on your PC, and Comi never takes screenshots.

**Website:** https://frankli-dev.github.io/comi-ai/

## Screenshots

**Today**: your day so far, by project, with the summary Comi writes for you.

![Today](docs/assets/screens/today.png)

**Timeline**: every block of work, the commits and the moments you marked.

![Timeline](docs/assets/screens/timeline.png)

**Cues**: to dos and reminders from one hotkey, shown at a natural break.

![Cues](docs/assets/screens/cues.png)

**Days**: a journal of past days, filled in from your timeline.

![Days](docs/assets/screens/days.png)

<sub>The screenshots use made-up demo data.</sub>

## Download

Get the latest installer from [Releases](https://github.com/frankli-dev/comi-ai/releases/latest). It needs 64-bit Windows 11, or Windows 10 version 2004 or later, and installs for your user only, with no admin prompt.

The installer isn’t signed yet, so Windows may say the app is new: choose **More info**, then **Run anyway**.

**Check your download (optional).** The release page lists a `sha256:` digest next to the installer. [`verify/`](verify) is a tiny Rust tool, with no dependencies and no network access, that compares the two:

```sh
cargo run --release --manifest-path verify/Cargo.toml -- Comi_0.3.1_x64-setup.exe sha256:<digest from the release page>
```

It prints `OK` when the file is the published one. In PowerShell, `Get-FileHash Comi_0.3.1_x64-setup.exe` gives the same hash.

Comi is free for now. A paid plan comes later; the website will say what’s in it before it starts.

## Help shape Comi

- Found a bug? [Open an issue](https://github.com/frankli-dev/comi-ai/issues).
- A security problem? Use [private vulnerability reporting](https://github.com/frankli-dev/comi-ai/security/advisories/new), not a public issue.
- Ideas, votes and partners: [Discussions](https://github.com/frankli-dev/comi-ai/discussions).

## This repository

This repository holds the website (in `docs/`, served by GitHub Pages), the releases, the licence and the `verify` tool. Comi’s source code is not public.

## Licence

Comi is proprietary software, free to use under the terms in [LICENSE.md](LICENSE.md). It includes open-source components under their own licences, listed in [THIRD-PARTY-NOTICES.md](THIRD-PARTY-NOTICES.md).

© 2026 frankli-dev. All rights reserved.
