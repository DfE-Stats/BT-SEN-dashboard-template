import { insertHeader, insertFooter, insertHead, insertNavButtons } from "./utils/page-layout.js";
import { readData } from "./utils/read-data.js";
import { insertValue } from "./utils/insert-value.js";
import { latest_year, updateYearSpans, first_year, last_year } from "./utils/update-years.js";
import { config } from "./config/config.js";
import { insertExpandButtons } from "./utils/expand-buttons.js";
import { downloadButton } from "./utils/download-button.js";
import { dateFormat } from "./utils/date-format.js";
import { populateInfoBoxes } from "./utils/info-boxes.js";
import { initCookieConsent } from "./utils/cookies.js";
import { barChart } from "./charts/bar-chart.js";

window.addEventListener("DOMContentLoaded", async () => {

    await insertHead("SEN Stage");
    initCookieConsent();
    insertHeader();
    insertNavButtons();
    insertFooter();
    insertExpandButtons();

    // Insert values into page cards below

    // Content for card 1

    const [SENSTAGE_data, SENSTAGE_meta] = await readData("SENSTAGE");
    updateYearSpans(SENSTAGE_data, SENSTAGE_meta);

    const card_1_raw = SENSTAGE_data
        .filter(row => row["Provision"] == "Total" &&
row["SEN Stage"] == "SEN Total" &&
["Nursery", "Reception", "Pre-school age", "Year 1", "Year 2", "Year 3", "Year 4", "Year 5", "Year 6", "Year 7", "Year 8", "Year 9", "Year 10", "Year 11", "Year 12", "Year 13", "Year 14", "Year 15"].includes(row["Year Group"]))
        .map(col => col["SEN Count"])
        .reduce((sum, value) => sum + (Number(value) || 0), 0);

    // BuildR display value: 69,230
    const card_1_value = card_1_raw.toLocaleString("en-GB", {
        minimumFractionDigits: 0,
        maximumFractionDigits: 0
    });
    insertValue("card-1-value", card_1_value);


    // Content for card 2

    const card_2_value = 5.67;
    insertValue("card-2-value", card_2_value);


    // Content for card 3

    const card_3_value = 2.89;
    insertValue("card-3-value", card_3_value);


    // Content for card 4

    const card_4_value = (9876).toLocaleString();
    insertValue("card-4-value", card_4_value);


    // End page card content

    // Insert chart content below

    // Content for chart 1
    // BuildR chart type: bar
    // BuildR matrix: SENSTAGE

    // BuildR bar chart config start
    const bar_chart_1_data = SENSTAGE_data;

    barChart({
        data: bar_chart_1_data,
        value: ["SEN Count"],
        bars: null,
        categories: "Year Group",
        canvas_id: "bar-canvas-1",
        expanded_canvas_id: "bar-canvas-1-expanded",
        label_format: "",
        stacked: true,
        align: "vertical",
        y_label: "",
        unit: "",
        comma_separator: true,
        label_dp: "0"
    });

    const bar_chart_1_query = {
        "Values": "SEN Count"
    };

    downloadButton(
        "chart-1-capture",
        "SENSTAGE",
        dateFormat(SENSTAGE_meta.updated),
        bar_chart_1_query
    );
    // BuildR bar chart config end

    // Content for chart 2
    // BuildR placeholder chart start

    // Bar chart example - replace with dynamic data as needed
    const bar_chart_data = [
        {
            "category": "Category A",
            "Type 1": 10,
            "Type 2": 15,
            "Type 3": 3
        },
        {
            "category": "Category B",
            "Type 1": 5,
            "Type 2": 7,
            "Type 3": 2
        }

    ]

    barChart({
       data: bar_chart_data,
       value: ["Type 1", "Type 2", "Type 3"],
       categories: "category",
       canvas_id: "bar-example",
       expanded_canvas_id: "bar-example-expanded",
       label_format: ",",
       y_label: "Value"
    });
    // BuildR placeholder chart end

    // End chart content

    // BuildR info boxes start
    populateInfoBoxes(
        [
            "Definitions",
            "Source",
            "What does the data mean?"
        ],
        [
            // DEFINITIONS BOX
            ``,

            // SOURCE BOX
            ``,

            // DATA MEANING BOX
            ``
        ]
    );
    // BuildR info boxes end


})
