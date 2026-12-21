---
title: Installing Daena
description: Find the current beta builds and verify release-specific requirements.
sidebar:
  order: 1
---

Open the [download page](/download/) and choose the current release for your computer. The page highlights a build when it can match your operating system and processor. You can always choose a different computer manually.

Read the release notes before upgrading and keep a separate backup of your project folder. Use alpha builds only with a copy of your project. If your system only has an alpha, you can wait for a beta.

## Verify your download

Expand the installation instructions beside your download. If GitHub provides a SHA-256 digest, the page shows it with a command for that exact archive. Run the command from the folder containing the downloaded file, before extracting it. If your browser renamed the file, use its new name in the command.

Compare the full result with the displayed digest. Uppercase and lowercase letters are equivalent. If the values differ, discard the download. A match confirms that the file matches the published archive. It does not replace a developer signature.

## Windows

Choose the ZIP for Windows 10 or 11 on a 64-bit Intel or AMD computer. Check **Settings → System → About → System type** if you’re unsure.

1. Right-click the ZIP, choose **Extract All**, and open the extracted folder.
2. Run the `.exe` installer and follow its prompts.
3. Open **Daena Archive** from the Start menu.

The installer is unsigned. If Microsoft Defender SmartScreen warns about the publisher, check that you downloaded the file from the [official Daena releases](https://github.com/daena-archive/daena/releases) and verify it before deciding whether to proceed.

## macOS

Open **Apple menu → About This Mac**. Look for an Apple chip, such as M1 or M2. The Apple Silicon build requires macOS 12 or later and does not run on Intel Macs. [Identify your Mac’s processor](https://support.apple.com/en-us/116943).

1. Open the ZIP, then open the `.dmg` disk image.
2. Drag **Daena Archive** to **Applications** and eject the disk image.
3. Launch **Daena Archive** from Applications.

If macOS cannot verify the developer, check the source and digest. Only if you trust the app, follow [Apple’s instructions for opening an unsigned app](https://support.apple.com/en-us/102445) in **Privacy & Security**. Stop if macOS reports malware or a damaged application.

## Linux

Run `uname -m` in a terminal. The AppImage is for `x86_64` computers. Older releases may include a Debian package inside a similarly named archive. Check the release notes for those versions.

1. Extract the `.tar.gz` archive into a folder you want to keep.
2. Open a terminal there and run `./Daena.AppImage`.
3. If the terminal reports “Permission denied”, run `chmod +x Daena.AppImage` once, then try again.

For FUSE errors, follow the [AppImage instructions for your distribution](https://docs.appimage.org/user-guide/troubleshooting/fuse.html).

## After installation

Follow [Creating a project](/docs/getting-started/creating-a-project/) to open a folder for your world. If you’re upgrading and an existing project fails to open, keep a copy of the original folder and review the release notes for migration instructions before trying again.

## Building from source

For Deno, Rust, and Tauri requirements, see [the developer setup guide](https://github.com/daena-archive/daena/blob/main/README.DEV.md).

<!-- TODO(screenshot): install step — Releases page with the current beta assets list highlighted. Replacement: capture the latest release only; do not hard-code version numbers or platforms in the image caption. -->
