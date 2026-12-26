
export interface IsoLinks {
    sourceforge: string;
    checksum: string;
    checksumAlgorithm: "SHA1" | "SHA256";
}

interface IsoData {
    kde: IsoLinks;
    gnome: IsoLinks;
    xfce: IsoLinks;
}

interface ReleaseData {
    releaseVer: string;
    releaseDate: string
}

export const releaseData: ReleaseData = {
    releaseVer: "v2026.12",
    releaseDate: "December 2026"
}

export const themedIso: IsoData = {
    kde: {
        sourceforge:
            "https://sourceforge.net/projects/arch-linux-gui/files/alg-plasma-2026.12-x86_64.iso/download",
        checksum:
            "dc2fde51d2a800bdf43dde897a624e26dc18f62b5e40b029efa07b4bd37f75f4",
        checksumAlgorithm: "SHA256",
    },
    gnome: {
        sourceforge:
            "https://sourceforge.net/projects/arch-linux-gui/files/alg-gnome-2026.12-x86_64.iso/download",
        checksum:
            "0954f239d3db88a461fadc335ae4f12ad00890a2016d6378f33d87ee7c753528",
        checksumAlgorithm: "SHA256",
    },
    xfce: {
        sourceforge:
            "https://sourceforge.net/projects/arch-linux-gui/files/alg-xfce-2026.12-x86_64.iso/download",
        checksum:
            "ef5a4e6f382ac856af810f27ce2fd910e371f190ac1e2c502207fa6b5591132c",
        checksumAlgorithm: "SHA256",
    },
};
