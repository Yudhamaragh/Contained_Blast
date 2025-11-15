function NE_explosion(x, y, radius) {
    let affectedCells = getCellsInRadius(x, y, radius);
    for (let cell of affectedCells) {
        if (isInsideContainer(cell)) {
            destroyCell(cell); // only destroy inside
        }
    }
}

function isInsideContainer(cell) {
    // Check for container walls around the cell
    // For example, return true if cell is not touching indestructible material
    return !isNextToIndestructible(cell);
}
