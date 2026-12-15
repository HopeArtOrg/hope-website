{
  description = "HopeArtOrg/hope-website";

  inputs = {
    flake-parts.url = "github:hercules-ci/flake-parts";
    nixpkgs.url = "github:NixOS/nixpkgs/nixos-unstable";
    nixpkgs-intel-mac.url = "github:NixOS/nixpkgs/nixpkgs-26.05-darwin";
  };

  outputs = inputs @ {flake-parts, ...}:
    flake-parts.lib.mkFlake {inherit inputs;} {
      systems = [
        "x86_64-linux"
        "aarch64-linux"
        "x86_64-darwin"
        "aarch64-darwin"
      ];

      perSystem = {system, ...}: let
        pkgs =
          if system == "x86_64-darwin"
          then inputs.nixpkgs-intel-mac.legacyPackages.${system}
          else inputs.nixpkgs.legacyPackages.${system};
        tools = p: let
          platform = p.stdenv.hostPlatform;
          binaryPlatform = "${platform.parsed.kernel.name}-${
            if platform.isAarch64
            then "arm64"
            else "x64"
          }";
          patchHooks = p.lib.optional platform.isLinux p.autoPatchelfHook;
          runtimeLibraries = p.lib.optional platform.isLinux p.stdenv.cc.cc.lib;
          musl = platform.isLinux && platform.isMusl;
          archivePlatform = binaryPlatform + p.lib.optionalString musl "-musl";
          nodejs = p.stdenvNoCC.mkDerivation rec {
            pname = "nodejs";
            version = "24.24.0";
            src = p.fetchurl {
              url = "${
                if musl
                then "https://unofficial-builds.nodejs.org/download/release"
                else "https://nodejs.org/dist"
              }/v${version}/node-v${version}-${archivePlatform}.tar.xz";
              hash =
                {
                  darwin-arm64 = "sha256-tE3afqi0g/Y0/GiQV1fOP3XyClJGfXSKEt/DZOtgWWA=";
                  darwin-x64 = "sha256-n3SdiNxuiXQIBSr6vkdjT5VDs/eaHgGTJMvIrbpMSGI=";
                  linux-arm64 = "sha256-HXK2wPlL7TAPRVr3pXw3OxuJnPZ2jFEXazNqIA213jE=";
                  linux-arm64-musl = "sha256-Pwo4hb88k9tVAEhoFeo3OZiikyHT24Xdh+MyUJ3v+Ro=";
                  linux-x64 = "sha256-4Y9iXFkJZ3OgjqvIieQam0SiZUeMo602RBtm+CFt3hc=";
                  linux-x64-musl = "sha256-SIjLMZPyMWXMvG0vvZ9gbWPNT4K8ZkpmRmQbiF97h/8=";
                }.${
                  archivePlatform
                };
            };
            nativeBuildInputs = patchHooks;
            buildInputs = runtimeLibraries;
            installPhase = ''
              mkdir -p "$out"
              cp -r bin include lib share "$out/"
            '';
          };
          pnpm = p.stdenvNoCC.mkDerivation rec {
            pname = "pnpm";
            version = "12.29.0";
            src = p.fetchurl {
              url = "https://registry.npmjs.org/@pnpm/exe.${archivePlatform}/-/exe.${archivePlatform}-${version}.tgz";
              hash =
                {
                  darwin-arm64 = "sha512-TORKHG9GItCv7/14kQ6zZXSn/bygexOmhQGQnGHNVMjOZnIGO//3tgyXFJGYUhsVCst9F3JllzvWfFikxpE9HA==";
                  darwin-x64 = "sha512-/zm+wzVr5L3KUXobSRf7o2XKKxwF4wuD+b0XiuvvU2vRvRi8QsBgDr1YBkZekaHzl879Rnmqa1KJOxcriby0eA==";
                  linux-arm64 = "sha512-tejnXtwjwGTI/vmQU5oX5ixkL0EWtLh0Hdi2o+ULaMNxMHMX4nYmV6WXOI4btYxHpC1bz3vx9XhVl4urDg5I3g==";
                  linux-arm64-musl = "sha512-QLxTQdIv48YhEDVpqjjWPO1DHOalo0mHKf64yxwFpItf0M1oJS9+DdGj2OKB6g65ZIB9RAsImV4rOl66Zm/VqQ==";
                  linux-x64 = "sha512-mDruKCmsGUqjfdPn8UuE8f/AyzOnM4jOOcV+biMlUwTZ2JnmZJ2z0Jn0aszNxaMiBR7np8qKvUq+hp+zHYbTQQ==";
                  linux-x64-musl = "sha512-zUBAx9QItglXuR1ds6BYCNi/K+jYzIshfOUZca8wrbarVv9l6dsck7YDTV5Lu/I5slG5+N83wo7txij9azzdnQ==";
                }.${
                  archivePlatform
                };
            };
            nativeBuildInputs = [p.makeWrapper] ++ patchHooks;
            buildInputs = runtimeLibraries;
            installPhase = ''
              install -Dm755 pnpm "$out/bin/pnpm"
              ln -s pnpm "$out/bin/pn"
              makeWrapper "$out/bin/pnpm" "$out/bin/pnpx" --add-flag dlx
              ln -s pnpx "$out/bin/pnx"
            '';
          };
        in
          with p; [
            nodejs
            pnpm
            git
            lefthook
          ];
      in {
        formatter = pkgs.alejandra;

        devShells =
          {
            default = pkgs.mkShell {
              name = "hope-website";
              packages = tools pkgs;
            };
          }
          // pkgs.lib.optionalAttrs pkgs.stdenv.isLinux {
            musl = pkgs.pkgsMusl.mkShell {
              name = "hope-website-musl";
              packages = tools pkgs.pkgsMusl;
            };
          };
      };
    };
}
