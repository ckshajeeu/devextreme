/**
 * DevExtreme (esm/__internal/ui/gantt/gantt_importer.js)
 * Version: 25.1.7
 * Build date: Mon Nov 10 2025
 *
 * Copyright (c) 2012 - 2025 Developer Express Inc. ALL RIGHTS RESERVED
 * Read about DevExtreme licensing here: https://js.devexpress.com/Licensing/
 */
import errors from "../../../ui/widget/ui.errors";
import Gantt from "devexpress-gantt";
export function getGanttViewCore() {
    if (!Gantt) {
        throw errors.Error("E1041", "devexpress-gantt")
    }
    return Gantt
}
