---
title: Installing Daena
description: Install Daena and handle first-launch prompts from Windows SmartScreen and macOS Gatekeeper.
sidebar:
  order: 1
---

Open the [download page](../../../download/) and choose the current release for your computer. The page highlights a build when it can match your operating system and processor. You can always choose a different computer manually.

Read the release notes before upgrading and keep a separate backup of your project folder. Use alpha builds only with a copy of your project. If your system only has an alpha, you can wait for a beta.

## Unsigned builds

The Windows and macOS downloads are unsigned. Download only from the [official Daena releases](https://github.com/daena-archive/daena/releases). The first time you open Daena, you may need to approve it for your computer.

## Windows

On Windows 10 or 11, check **Settings → System → About → System type**. Choose `windows-aarch64.zip` for an ARM64-based processor or `windows-x86_64.zip` for an x64-based Intel or AMD processor.

1. Right-click the ZIP, choose **Extract All**, and open the extracted folder.
2. Run the `.exe` installer and follow its prompts.
3. Open **Daena Archive** from the Start menu.

If Microsoft Defender SmartScreen displays **Windows protected your PC** for the unrecognized installer, select **More info**. Check the filename, then select **Run anyway** if you trust the download and Windows offers that option. If the option is missing on a managed computer, ask your administrator.

A malware detection is a different warning. Stop if Microsoft Defender reports a threat. Keep antivirus protection on and do not add a file or folder exclusion.

## macOS

Open **Apple menu → About This Mac**. Look for an Apple chip, such as M1 or M2. The Apple Silicon build requires macOS 12 or later and does not run on Intel Macs. [Identify your Mac’s processor](https://support.apple.com/en-us/116943).

1. Open the ZIP, then open the `.dmg` disk image.
2. Drag **Daena Archive** to **Applications** and eject the disk image.
3. Launch **Daena Archive** from Applications.

If Gatekeeper cannot verify the developer, check that your download came from the official release. If you trust this copy, open **System Settings → Privacy & Security** after the first attempt. Look for Daena Archive, click **Open Anyway**, then confirm. On macOS 12, look under **System Preferences → Security & Privacy → General**. See [Apple’s guidance on approving an app](https://support.apple.com/en-us/102445). Stop if macOS reports malware or a damaged application.

## Linux

Run `uname -m` in a terminal. Choose the AppImage archive ending in `linux-aarch64.tar.gz` for ARM64 (`aarch64`) or `linux-x86_64.tar.gz` for Intel or AMD (`x86_64`). Older releases may include a Debian package inside a similarly named archive. Check the release notes for those versions.

1. Extract the `.tar.gz` archive into a folder you want to keep.
2. Open a terminal there and run `./Daena.AppImage`.
3. If the terminal reports “Permission denied”, run `chmod +x Daena.AppImage` once, then try again.

For FUSE errors, follow the [AppImage instructions for your distribution](https://docs.appimage.org/user-guide/troubleshooting/fuse.html).

## Optional checksum verification

Selecting **Download** opens the installation instructions for that build. You can also expand them manually before downloading. If GitHub provides a digest, expand **Verify the SHA-256 checksum** to see the command for that archive. Run the command from the folder containing the downloaded file, before extracting it. If your browser renamed the file, use its new name in the command.

Compare the full result with the displayed digest. Uppercase and lowercase letters are equivalent. If the values differ, discard the download. A match confirms that the file matches the published archive. It does not replace a developer signature.

## After installation

Follow [Creating a project](../creating-a-project/) to open a folder for your world. If you’re upgrading and an existing project fails to open, keep a copy of the original folder and review the release notes for migration instructions before trying again.

## Building from source

For Deno, Rust, and Tauri requirements, see [the developer setup guide](https://github.com/daena-archive/daena/blob/main/README.DEV.md).

<!-- TODO(screenshot): install step — Releases page with the current beta assets list highlighted. Replacement: capture the latest release only; do not hard-code version numbers or platforms in the image caption. -->
