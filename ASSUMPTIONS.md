# Assumptions and decisions log

| ID | Decision / assumption | Reason |
|---|---|---|
| A01 | Use the supplied 24-row practice dataset as the only service catalogue. | Keeps the output traceable to the task input. |
| A02 | Preserve all five field names and source values. | Required by the learning guide and data dictionary. |
| A03 | Treat `service_id` as text. | The data dictionary explicitly says to preserve it as text. |
| A04 | Treat `duration_min` as positive whole minutes. | Field name and example values indicate minutes. |
| A05 | Treat `price` as a non-negative number but do not show a currency symbol. | Currency is not supplied; adding one would invent information. |
| A06 | Interpret `available_slot` as a 24-hour `HH:MM` value. | Supplied examples use values such as 09:00, 11:00 and 15:30. |
| A07 | Do not replace blank or invalid values with defaults. | The guide says not to silently replace missing values. |
| A08 | Booking confirmation is simulated in the browser only. | This is a fictional practice case with no backend requirement. |
| A09 | Use responsive HTML/CSS/JavaScript without a framework or database. | Sufficient for the requested static responsive pages and easy to reproduce. |
| A10 | Use fictional sample labels exactly as supplied. | No real service categories or business identity are provided. |

| A11 | Product name is “Form & Flow”, a fictional project identity. | The task asks for a simulated service booking website and does not provide a real company brand. |
| A12 | Motion effects are progressive enhancements and must not hide core content. | Accessibility, browser compatibility and usability take priority over animation. |
| A13 | Pointer tilt/parallax only runs on devices with a fine pointer and hover support. | Avoids unwanted motion on touch devices and mobile layouts. |
| A14 | Reduced-motion preference disables non-essential animation. | Respects operating-system accessibility preferences. |
