import { BoxGeometry, Mesh, MeshStandardMaterial, } from "three";

const spec = {
    color: "purple"
};

export function createCube() {
    // create geometry
    const geometry = new BoxGeometry(2, 2, 2);
    // create a default (white) basic material
    const material = new MeshStandardMaterial(spec);

    // create a Mesh containing the geometry and material
    const cube = new Mesh(geometry, material);
    cube.rotation.set(1, 1, 1);
    return cube;

}