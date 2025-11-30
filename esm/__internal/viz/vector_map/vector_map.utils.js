/**
 * DevExtreme (esm/__internal/viz/vector_map/vector_map.utils.js)
 * Version: 25.1.7
 * Build date: Mon Nov 10 2025
 *
 * Copyright (c) 2012 - 2025 Developer Express Inc. ALL RIGHTS RESERVED
 * Read about DevExtreme licensing here: https://js.devexpress.com/Licensing/
 */
let nextDataKey = 1;
export function generateDataKey() {
    return "vectormap-data-" + nextDataKey++
}
