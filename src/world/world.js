// components
import { createCamera } from "../components/camera";
import { createCube } from "../components/cube";
import { createLights } from "../components/light";
import { createScene } from "../components/scene";

// systems
import { createRenderer } from "../systems/renderer";
import { Resizer } from "../systems/Resizer";

class World {
    #renderer;
    #scene;
    #camera;

    constructor(container) {
        this.#camera = createCamera();
        this.#scene = createScene();
        this.#renderer = createRenderer();
        container.append(this.#renderer.domElement);

        const cube = createCube();
        const light = new createLights();

        this.#scene.add(cube, light);

        new Resizer(this.#camera, this.#renderer, container);
    }
    render() {
        // draw a single frame
        this.#renderer.render(this.#scene, this.#camera);
    }
}

export { World };