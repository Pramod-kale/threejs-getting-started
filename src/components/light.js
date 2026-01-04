import { DirectionalLight, PointLight, SpotLight } from "three";

export function createLights() {
    const light = new DirectionalLight("white", 8);
    light.position.set(50, 50, 50);
    return light;
}