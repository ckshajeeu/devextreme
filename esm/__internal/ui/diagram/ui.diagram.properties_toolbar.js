/**
 * DevExtreme (esm/__internal/ui/diagram/ui.diagram.properties_toolbar.js)
 * Version: 25.1.7
 * Build date: Mon Nov 10 2025
 *
 * Copyright (c) 2012 - 2025 Developer Express Inc. ALL RIGHTS RESERVED
 * Read about DevExtreme licensing here: https://js.devexpress.com/Licensing/
 */
import DiagramCommandsManager from "../../ui/diagram/diagram.commands_manager";
import DiagramToolbar from "../../ui/diagram/ui.diagram.toolbar";
class DiagramPropertiesToolbar extends DiagramToolbar {
    _getCommands() {
        return DiagramCommandsManager.getPropertiesToolbarCommands()
    }
}
export default DiagramPropertiesToolbar;
