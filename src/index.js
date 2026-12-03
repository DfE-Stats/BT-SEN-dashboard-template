import { insertHeader, insertFooter, insertHead, insertNavButtons } from "./utils/page-layout.js";
import { readData } from "./utils/read-data.js";
import { insertValue } from "./utils/insert-value.js";
import { latest_year, updateYearSpans, first_year } from "./utils/update-years.js";
import { config } from "./config/config.js";
import { initCookieConsent } from "./utils/cookies.js";

window.addEventListener("DOMContentLoaded", async () => {

    await insertHead("Home");
    initCookieConsent();
    insertHeader();
    insertNavButtons();
    insertFooter();


    // Insert values into homepage cards below

    // Content for card 1

    const [SENSTAGE_data, SENSTAGE_meta] = await readData("SENSTAGE");
    updateYearSpans(SENSTAGE_data, SENSTAGE_meta);

    const headline_1_raw = SENSTAGE_data
        .filter(row => row["Provision"] == "Total" && row["SEN Stage"] == "SEN Total" && ["Nursery", "Reception", "Pre-school age", "Year 1", "Year 2", "Year 3", "Year 4", "Year 5", "Year 6", "Year 7", "Year 8", "Year 9", "Year 10", "Year 11", "Year 12", "Year 13", "Year 14", "Year 15"].includes(row["Year Group"]))
        .map(col => col["SEN Count"])
        .reduce((sum, value) => sum + (Number(value) || 0), 0);

    // BuildR display value: 69,230
    const headline_1 = headline_1_raw.toLocaleString("en-GB", {
        minimumFractionDigits: 0,
        maximumFractionDigits: 0
    });
    insertValue("headline-1-value", headline_1);


    // Content for card 2


    // Content for card 3


    // Content for card 4


    // Content for card 5


    // Content for card 6


})
