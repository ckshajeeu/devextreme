/**
 * DevExtreme (cjs/__internal/scheduler/utils/options/constants_view.js)
 * Version: 25.1.7
 * Build date: Mon Nov 10 2025
 *
 * Copyright (c) 2012 - 2025 Developer Express Inc. ALL RIGHTS RESERVED
 * Read about DevExtreme licensing here: https://js.devexpress.com/Licensing/
 */
"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
exports.VIEW_TYPES = exports.VIEWS = exports.DEFAULT_VIEW_OPTIONS = void 0;
const VIEWS = exports.VIEWS = {
    DAY: "day",
    WEEK: "week",
    WORK_WEEK: "workWeek",
    MONTH: "month",
    TIMELINE_DAY: "timelineDay",
    TIMELINE_WEEK: "timelineWeek",
    TIMELINE_WORK_WEEK: "timelineWorkWeek",
    TIMELINE_MONTH: "timelineMonth",
    AGENDA: "agenda"
};
const VIEW_TYPES = exports.VIEW_TYPES = Object.values(VIEWS);
const getView = (type, groupOrientation) => ({
    groupOrientation: groupOrientation,
    intervalCount: 1,
    type: type
});
const DEFAULT_VIEW_OPTIONS = exports.DEFAULT_VIEW_OPTIONS = {
    day: getView("day", "horizontal"),
    week: getView("week", "horizontal"),
    workWeek: getView("workWeek", "horizontal"),
    month: getView("month", "horizontal"),
    timelineDay: getView("timelineDay", "vertical"),
    timelineWeek: getView("timelineWeek", "vertical"),
    timelineWorkWeek: getView("timelineWorkWeek", "vertical"),
    timelineMonth: getView("timelineMonth", "vertical"),
    agenda: {
        agendaDuration: 7,
        intervalCount: 1,
        type: "agenda"
    }
};
