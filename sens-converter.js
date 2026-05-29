/**
 * NovusTools - Vanilla JS Game Sensitivity Converter
 * Converts mouse sensitivity across different FPS engines including DPI adjustments.
 */

const ENGINE_MULTIPLIERS = {
    'cs2': 1,              // Source Engine base
    'valorant': 0.314465,  // Unreal Engine (Riot Custom)
    'ow2': 3.333333,       // Overwatch Engine
    'cod': 3.333333,       // IW Engine
    'destiny2': 3.333333,  // Tiger Engine
    'r6': 3.839723,        // AnvilNext
    'fortnite': 0.252525   // Unreal Engine
};

function convertGameSensitivity(currentSens, currentDPI, targetDPI, gameFrom, gameTo) {
    if (currentSens <= 0 || currentDPI <= 0 || targetDPI <= 0) {
        return { error: "Invalid sensitivity or DPI values. Must be greater than 0." };
    }

    const multiplierFrom = ENGINE_MULTIPLIERS[gameFrom.toLowerCase()];
    const multiplierTo = ENGINE_MULTIPLIERS[gameTo.toLowerCase()];

    if (!multiplierFrom || !multiplierTo) {
        return { error: "Unsupported game engine provided." };
    }

    // 1. Calculate DPI Ratio
    const dpiRatio = currentDPI / targetDPI;

    // 2. Convert to common base (CS2 / Source Engine = 1)
    const baseSens = currentSens / multiplierFrom;

    // 3. Convert to target engine and apply DPI ratio
    const finalSens = (baseSens * multiplierTo) * dpiRatio;

    return {
        originalSens: currentSens,
        originalDpi: currentDPI,
        targetDpi: targetDPI,
        convertedSens: Number(finalSens.toFixed(3)),
        engineFrom: gameFrom,
        engineTo: gameTo
    };
}

// Example Usage:
// const newSens = convertGameSensitivity(1.5, 800, 800, 'cs2', 'valorant');
// console.log("Your new sensitivity is:", newSens.convertedSens);
