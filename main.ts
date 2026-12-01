namespace SpriteKind {
    export const warn = SpriteKind.create()
}
controller.A.onEvent(ControllerButtonEvent.Pressed, function () {
    Render.toggleViewMode()
})
let hero = Render.getRenderSpriteVariable()
tiles.setCurrentTilemap(tilemap`level4`)
Render.getRenderSpriteVariable().setPosition(130, 230)
