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
        tools = p:
          with p; [
            nodejs_24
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
