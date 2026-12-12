# Install on a host

## Supported platforms

| System | Architecture | Format |
| --- | --- | --- |
| Debian, Ubuntu | amd64, arm64 | `.deb` |
| RHEL, AlmaLinux | x86_64, aarch64 | `.rpm` |
| Other Linux | x86_64, aarch64 | `.tar.gz` standalone binary |
| macOS | Apple Silicon | `.tar.gz` standalone binary |
| Windows | x86_64, arm64 | `.zip` standalone binary |

## Download

Download the build for the system from `https://dl.ricochet.rs/ricochet-server/<version>/<file>`, using the version, file, and SHA-256 from this table.
Check the SHA-256 before installing, and stop if it does not match.

| Build | File | Version | SHA-256 |
| --- | --- | --- | --- |
| linux-x86_64-deb | `ricochet-server_<version>-1_amd64.deb` | 0.27.0 | `f7c1884ef26be48bca10d38004a389bfd0188518b5f10ad6a8753217deede11f` |
| linux-aarch64-deb | `ricochet-server_<version>-1_arm64.deb` | 0.27.0 | `3a5b2b4a70409ff8fe0ad89c288302339ad894cbfdb269be387ab0dd4b2291c7` |
| linux-x86_64-rpm | `ricochet-server-<version>-1.el10.x86_64.rpm` | 0.27.0 | `621ee85e4617d1e3fd2c76829682e10f566b02a20a79eb6c672cbe9429a7f2aa` |
| linux-aarch64-rpm | `ricochet-server-<version>-1.el10.aarch64.rpm` | 0.27.0 | `4bc1a1b696e67b7770596e5cd6aced731ce204ff29bffd7786991a8603e94a14` |
| linux-x86_64-tar | `ricochet-<version>-x86_64.tar.gz` | 0.27.0 | `40b64af8bb085177be1e17c3cab3d3364c9dbd5cad3e9f49f5dc6e9245026c5d` |
| linux-aarch64-tar | `ricochet-<version>-aarch64.tar.gz` | 0.27.0 | `e6d1b3ae2300998c82c6a394893e153c2f025ed4cfcbe46403a8ea6a023cb171` |
| macos-aarch64-tar | `ricochet-<version>-aarch64-macos.tar.gz` | 0.27.0 | `d91abe48b550a5b89ab4fadf6e343072394b9e9be691b8866dc2684a01967039` |
| windows-x86_64-zip | `ricochet-<version>-x86_64-windows.zip` | 0.27.0 | `53b143be0690f69f95df31ea9627e1455f0e25ce502f768683fe0a164adf1421` |
| windows-aarch64-zip | `ricochet-<version>-aarch64-windows.zip` | 0.27.0 | `46fda6d5f8a5fb9fb1748f91e69a1d6d912a7680ce9aa2cbc52a2edeaf7967c2` |

```sh
# Linux
curl -fLO https://dl.ricochet.rs/ricochet-server/<version>/<file>
echo "<sha256>  <file>" | sha256sum -c -

# macOS
curl -fLO https://dl.ricochet.rs/ricochet-server/<version>/<file>
echo "<sha256>  <file>" | shasum -a 256 -c -
```

```powershell
# Windows PowerShell
curl.exe -fLO https://dl.ricochet.rs/ricochet-server/<version>/<file>
if ((Get-FileHash <file> -Algorithm SHA256).Hash -ne "<sha256>") { throw "Checksum does not match" }
```

## Debian and Ubuntu

```sh
sudo apt install ./ricochet-server_<version>-1_<arch>.deb
```

## RHEL and AlmaLinux

```sh
sudo dnf install ./ricochet-server-<version>-1.el10.<arch>.rpm
```

Use `dnf install` for upgrades and downgrades too, not `dnf upgrade`.

## Configure and start

The packages install the `ricochet` binary, a `ricochet-server` systemd service, and an AppArmor profile.
The service reads `/var/lib/ricochet/ricochet-config.toml` and stores its data in `/var/lib/ricochet/data`.

```toml
url = "https://ricochet.example.com"

[auth.oidc]
issuer_url = "https://idp.example.com/"
client_id = "your-client-id"
client_secret = "your-client-secret"
redirect_url = "https://ricochet.example.com/oauth/callback"
```

The file contains the client secret, so restrict it:

```sh
sudo chmod 0600 /var/lib/ricochet/ricochet-config.toml
sudo chown root:root /var/lib/ricochet/ricochet-config.toml
sudo systemctl daemon-reload
sudo systemctl enable --now ricochet-server
sudo systemctl status ricochet-server
```

## Standalone binary on Linux

Use it only on a Linux system without a package, because it has no service, AppArmor profile, or language tools.

```sh
tar -xzf ricochet-<version>-<arch>.tar.gz
chmod +x ricochet-server
sudo mv ricochet-server /usr/local/bin/ricochet
```

Ricochet runs content in rootless containers, so the account that runs it needs subordinate IDs, and Ubuntu 23.10 and newer need an AppArmor profile:

```sh
# Debian and Ubuntu: sudo apt install uidmap
# RHEL and AlmaLinux: sudo dnf install shadow-utils-subid
sudo usermod --add-subuids 100000-165535 root
sudo usermod --add-subgids 100000-165535 root
sudo ricochet setup-apparmor
sudo ricochet check-security
```

Use an unused range if `/etc/subuid` or `/etc/subgid` already assigns `100000-165535`, and use the account that runs Ricochet instead of `root`.
Set `home` to an absolute path in the config, then start it:

```sh
ricochet start --config /etc/ricochet/ricochet-config.toml
ricochet start --config /etc/ricochet/ricochet-config.toml --daemon
ricochet stop --config /etc/ricochet/ricochet-config.toml
```

With `--daemon`, Ricochet keeps running after the terminal closes and writes `ricochet.pid`, `ricochet.stdout`, and `ricochet.err` to `home`.
Pass `ricochet stop` the same `--config`.

## macOS

Apple Silicon only.
Keep the name `ricochet-server` so it does not replace the `ricochet` CLI on the same machine.

```sh
tar -xzf ricochet-<version>-aarch64-macos.tar.gz
chmod +x ricochet-server
sudo mv ricochet-server /usr/local/bin/ricochet-server
ricochet-server start --config /path/to/ricochet-config.toml
```

Install `uv`, `juliaup`, and `renv` yourself, because the macOS binary does not include them.

## Windows

```powershell
Expand-Archive "ricochet-<version>-<arch>-windows.zip" -DestinationPath . -Force
New-Item -ItemType Directory -Force "$env:LOCALAPPDATA\Programs\Ricochet" | Out-Null
Move-Item .\ricochet-server.exe "$env:LOCALAPPDATA\Programs\Ricochet\ricochet-server.exe" -Force
ricochet-server start --config C:\path\to\ricochet-config.toml
```

Add `%LOCALAPPDATA%\Programs\Ricochet` to `PATH`.
Windows has no `--daemon` or `stop`, so stop it with Ctrl+C or run it under a service manager.

## System libraries for package builds

R and Python packages that compile from source need these on Debian and Ubuntu:

```sh
sudo apt install \
  libgit2-dev libxml2-dev libharfbuzz-dev libfreetype-dev libfontconfig-dev \
  libgdal-dev libproj-dev libgeos-dev libjq-dev libmagick++-dev \
  libnetcdf-dev libfribidi-dev jags libglpk-dev libpng-dev \
  libsecret-1-dev poppler-utils libreadline-dev unixodbc-dev \
  default-jdk-headless libicu-dev libudunits2-dev libsodium-dev \
  zlib1g-dev libglu1-mesa-dev libcairo2-dev git freetds-common \
  libv8-dev librsvg2-dev libsqlite3-dev libpq-dev libgmp3-dev libmpfr-dev
```

On RHEL and AlmaLinux:

```sh
sudo dnf install \
  libgit2-devel libxml2-devel harfbuzz-devel freetype-devel fontconfig-devel \
  gdal-devel proj-devel geos-devel jq-devel ImageMagick-c++-devel \
  netcdf-devel fribidi-devel glpk-devel libpng-devel \
  libsecret-devel poppler-utils readline-devel unixODBC-devel \
  java-21-openjdk-headless libicu-devel udunits2-devel libsodium-devel \
  zlib-devel mesa-libGLU-devel cairo-devel git freetds \
  librsvg2-devel sqlite-devel libpq-devel gmp-devel mpfr-devel
```

The `devxy.data_science_core` Ansible collection has roles that install R, Python, and these libraries.

## Uninstall

```sh
sudo systemctl disable --now ricochet-server
sudo apt purge ricochet-server   # or: sudo dnf remove ricochet-server
```

Removing the package leaves the config file at `/var/lib/ricochet/ricochet-config.toml` in place.
