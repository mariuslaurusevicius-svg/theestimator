// Rangovų puslapiai angliškai (laukai – žr. biz-lt.cjs).
module.exports = {
  common: {
    nav: 'For contractors', idxTitle: 'Contractor Tools: Estimate Template, Markup, Hourly Rate', idxDesc: 'Free tools for construction and renovation contractors: Excel estimate template, markup and margin calculator, hourly rate calculator and quantity takeoff guide.',
    idxH1: 'Tools for contractors', idxLead: 'Price a job so that you win it and still make money. A template, two calculators and short, practical explanations.',
    homeH: 'For contractors', homeP: 'Labor rates, estimate template, markup, hourly rate and quantities from drawings.', more: 'More for contractors', ai: 'AI-generated image',
    dl: 'Download the template (Excel)', dlNote: 'Free, no sign-up. Works in Excel, Google Sheets and LibreOffice.'
  },
  template: {
    title: 'Construction Estimate Template: Free Excel Download', card: 'Excel template with formulas and a proposal sheet',
    desc: 'Free construction estimate template in Excel for contractors: quantities, labor, materials, overhead, profit, tax and a one-page proposal for the client. No sign-up.',
    h1: 'Construction estimate template (Excel)', alt: 'Contractor working on a laptop next to rolled drawings in a room under renovation',
    lead: 'A template you can fill in straight away. Enter the dimensions, quantities and your own prices, and the totals, overhead, profit and tax work themselves out.',
    secs: [
      ['Download', '{FILE}'],
      ['What is in the template', '<ul class="list"><li><b>Quantities.</b> Enter room length, width, height and openings to get floor, ceiling and wall areas and the perimeter.</li><li><b>Estimate.</b> Work items grouped into sections, with labor and materials priced separately on every line.</li><li><b>Proposal.</b> One page for the client: total, what is included, what is not, time and payment terms.</li></ul><p>The template is filled in with a small bathroom job. <b>The prices are only an example</b> to show how the formulas work. Replace them with your own.</p>'],
      ['How to fill it in', '<ol class="list"><li>List the rooms and openings on the “Quantities” sheet.</li><li>On the “Estimate” sheet keep the items you need, delete the rest and copy a line to add a new one.</li><li>Enter the quantity, labor price and material price per unit.</li><li>At the bottom, set overhead, profit, contingency and sales tax or VAT in percent.</li><li>On the “Proposal” sheet add the client details and everything the price does not include.</li></ol>'],
      ['What clients look for in an estimate', '<ul class="list"><li>Every work item with a quantity and a unit, not one line saying “bathroom renovation”.</li><li>Labor and materials shown separately, so they can choose cheaper tiles without haggling over your work.</li><li>Preparation: priming, levelling, waterproofing, protection, waste removal.</li><li>What is not included. This list prevents most disputes.</li><li>How many days the offer is valid.</li></ul>']
    ],
    faq: [['What is the difference between an estimate and a quote?', 'An estimate is your best calculation of the likely cost, and the final figure may change. A quote is a fixed price for a defined scope. Say clearly on the document which one it is.'],
      ['Should I show the client my profit percentage?', 'You do not have to. Many contractors spread overhead and profit across the line prices and keep the version with percentages for themselves.'],
      ['Does the template work for large projects?', 'It works well for apartments and house renovations. Tenders often require the client\'s own form or estimating software, so read the tender documents first.']]
  },
  markup: {
    title: 'Markup vs Margin Calculator for Contractors', card: 'Why a 20% markup is not a 20% margin',
    desc: 'Free markup and margin calculator for contractors: enter your cost and get the selling price, profit, markup and margin. With a conversion table and examples.',
    h1: 'Markup and margin calculator', alt: 'Contractor adding up receipts in the open door of his work van in the evening',
    lead: 'Added 20% and expect to keep 20%? You will keep 16.7%. Enter your own figures and see both percentages.',
    secs: [
      ['', '{CALC}'],
      ['Markup vs margin', '<p><b>Markup</b> is a percentage of your cost. <b>Margin</b> is a percentage of the selling price. The profit is the same money, but the percentages differ.</p><p>Example: a job costs you 1,000 and you sell it for 1,200. The profit is 200. Markup is 200 ÷ 1,000 = 20%. Margin is 200 ÷ 1,200 = 16.7%.</p><ul class="list"><li>Price from markup = cost × (1 + markup).</li><li>Price from margin = cost ÷ (1 − margin).</li></ul>'],
      ['Conversion table', '{TABLE}'],
      ['Where contractors lose their profit', '<ul class="list"><li>Only materials and wages go into the cost, while fuel, tools, insurance, phone and bookkeeping are left to “come out of the profit”.</li><li>They want a 20% margin but add a 20% markup.</li><li>Discounts come off the price: a 10% discount on a 16.7% margin takes 60% of the profit.</li><li>Sales tax or VAT is treated as income. Work without tax and add it at the end.</li></ul>']
    ],
    faq: [['What markup should a contractor use?', 'There is no single right number. First work out what it costs to run your company for a year and what share of turnover that is. The markup has to cover it and still leave a profit, even when a job runs over.'],
      ['Should I mark up materials?', 'Usually yes. Someone has to choose, order, collect and store them, and deal with faulty ones. What matters is that the client knows the price in advance and does not discover it on the invoice.'],
      ['Should I calculate with tax included?', 'No. Tax you collect is not your income. Calculate cost and price without it and add the tax to the final total.']]
  },
  hourly: {
    title: 'Contractor Hourly Rate Calculator (with Labor Burden)', card: 'What an hour of your work has to cost',
    desc: 'Work out a contractor hourly rate: wages with taxes and insurance (labor burden), vehicle, tools, office costs, billable hours and profit. Free calculator.',
    h1: 'Contractor hourly rate calculator', alt: 'Two workers unloading tools from a van in front of a house early in the morning',
    lead: 'Your hourly rate is not the wage divided by 168. It has to cover taxes, the van, tools, holidays and all the hours nobody pays for.',
    secs: [
      ['', '{CALC}'],
      ['Why only about 130 hours', '<p>A year has about 250 working days. Take away 20 days of holiday and 5 sick days and 225 are left. That is 1,800 hours, or 150 a month.</p><p>Some of those go on driving, quoting, buying materials and fixing small things. If that is 10–15%, clients pay for roughly <b>130 hours a month</b>. Track your own hours for at least a month and use the real figure.</p>'],
      ['What to include', '<ul class="list"><li><b>Labor burden:</b> the full cost of the worker, not the take-home pay. Add payroll taxes, insurance, paid leave and benefits.</li><li><b>Vehicle and tools:</b> van lease or depreciation, fuel, insurance, blades, bits and repairs.</li><li><b>Company:</b> bookkeeping, phone, advertising, liability insurance, storage and your own time spent running jobs.</li><li><b>Profit:</b> this is not your salary. It covers late payments and pays for new equipment.</li></ul>'],
      ['Hourly rate or price per m²?', '<p>Clients prefer a price per square metre, per square foot or for the whole job, but you need to know the hours behind it. For example, if one tiler sets 8 m² (about 86 ft²) a day and the rate is 50 an hour, the day costs 400 and one square metre costs 50 (about 4.65 per ft²). Price preparation, grouting and cutting separately.</p>']
    ],
    faq: [['What is labor burden?', 'Everything an employee costs you on top of the hourly wage: payroll taxes, workers\' compensation or other insurance, paid leave, benefits and training. Wage plus burden is your real labor cost.'],
      ['What if a competitor charges less?', 'Check whether preparation, waste, warranty and taxes are in their price. A cheaper offer is often just a shorter one. A clear list of what is included helps more than a discount.'],
      ['How often should I recalculate?', 'At least once a year, and whenever wages, taxes, fuel prices or the size of your team change.']]
  },
  prices: {
    title: 'Construction Labor Rates 2026: US, UK and Lithuania', card: 'Tiling, drywall, painting and flooring rates by country',
    desc: 'Construction labor rates for 2026: US prices per square foot, UK trade day rates and prices per m², and Lithuanian prices per m². Every figure has its source.',
    h1: 'Construction labor rates by country', alt: 'Contractor discussing prices with a homeowner in a half-tiled bathroom',
    lead: 'What tiling, drywall, painting and flooring labor costs in the US, the UK and Lithuania. Published rates, with sources, checked in December 2026.',
    secs: [
      ['US labor rates per square foot', '{RATES_US}<p>National ranges, mostly without materials. Expert Build Calc puts the Northeast 20–40% above average and the Southeast and Midwest 15–25% below. Published tile rates also differ between sources: <a href="https://www.taskrabbit.com/cost-guides/tiling-installation" rel="nofollow noopener" target="_blank">Taskrabbit</a> gives $5–$15 for standard work.</p>'],
      ['UK trade day rates', '{RATES_UKD}<p>Averages published by Checkatrade, last updated in October 2026.</p>'],
      ['UK prices per m²', '{RATES_UKM}<p>LVT and screed are labour only. The plastering sources do not say clearly whether materials are included, so ask. Tiling is usually quoted with adhesive and grout: <a href="https://www.mybuilder.com/tiling/price-guides/tiling-cost" rel="nofollow noopener" target="_blank">MyBuilder</a> gives an average of £80–£130 per m².</p>'],
      ['Lithuanian prices', '{RATES_LT}<p>Labor only. We left out the cheapest adverts, so this is the upper part of the market: a <a href="https://vidausapdailavilnius.lt/" rel="nofollow noopener" target="_blank">comparison of 19 Vilnius price sources</a> has a median of €25 per m² for tiling. Most price lists do not say whether VAT is included.</p>'],
      ['Why the same job costs more or less', '<ul class="list"><li>Substrate: an uneven wall or floor has to be levelled first, and that is separate work.</li><li>Quantity: a small bathroom costs more per unit of area than a large open floor.</li><li>Format and pattern: large tiles, herringbone and mitred edges take longer.</li><li>Access: upper floors without an elevator, city parking, working in an occupied home.</li><li>What is included: protection, waste removal, insurance, warranty.</li></ul>'],
      ['How to use these rates', '<p>Use them to check a quote, not to set your own price. A published average does not know your van, insurance or travel time. Work out <a href="/contractors/hourly-rate-calculator/">your own hourly rate</a>, multiply it by the hours the job really takes and compare the result with the table. Then put the numbers into the <a href="/contractors/estimate-template/">estimate template</a>.</p>']
    ],
    faq: [['How much does tile installation labor cost per square foot?', 'HomeGuide puts US tile labor at $8–$20 per square foot in 2026, and Taskrabbit at $5–$15 for standard work. Large-format tile, patterns and showers are at the upper end.'],
      ['What is a tiler’s day rate in the UK?', 'Checkatrade gives £250–£350 a day, or about £40 an hour, as of October 2026.'],
      ['Do these rates include materials?', 'Mostly not. US interior painting is the price charged to the client, and UK plastering sources are not clear about materials. Always ask for labor and materials on separate lines.'],
      ['Why do published rates differ so much?', 'Regions, job sizes and what is counted all differ. Some guides include prep and small materials, others only laying the finish. Compare written quotes for the same scope.']]
  },
  estimate: {
    title: 'How to Estimate a Construction Job: 8 Steps and Mistakes', card: 'From the site visit to the proposal',
    desc: 'How to estimate a construction or renovation job: site visit, quantities, labor, materials, overhead, profit and contingency. With an example and common mistakes.',
    h1: 'How to estimate a construction job', alt: 'Builder measuring an empty apartment with a laser distance meter before renovation',
    lead: 'Most jobs that lose money lose it before work starts: something was forgotten, a quantity was guessed, there was no contingency. This order of work helps you avoid that.',
    secs: [
      ['Step by step', '<ol class="gsteps"><li><h3>Visit the site</h3><p>Photograph every wall, floor, ceiling, the electrical panel and the pipes. Hold a long straightedge to the walls, because a crooked wall means extra work. Ask about the elevator, parking and permitted working hours.</p></li><li><h3>Agree what the client wants</h3><p>Write down who buys the tiles, fixtures and doors, what finish is expected and the deadline.</p></li><li><h3>Measure the quantities</h3><p>Floors, walls without openings, ceilings, perimeters, electrical and plumbing points. Take them from the drawings and check on site.</p></li><li><h3>List every work item in order</h3><p>Demolition, disposal, preparation, plumbing and electrics, levelling, waterproofing, finishes, cleaning. Walk through the job day by day in your head and you will notice what is missing.</p></li><li><h3>Price the labor</h3><p>Estimate the hours and multiply by your hourly rate, or use your own unit prices checked on past jobs.</p></li><li><h3>Price the materials</h3><p>Add waste, primer, fixings, tape, silicone and delivery. Check this week\'s prices.</p></li><li><h3>Add overhead, profit and contingency</h3><p>In old houses contingency matters most, because there is often a surprise under old tiles or floors. Tell the client in writing when it is used.</p></li><li><h3>State what is not included</h3><p>Add how long the offer is valid, the payment stages and how extra work is priced.</p></li></ol>'],
      ['From cost to price', '<table><tbody><tr><td>Labor and materials</td><td class="n">1,000</td></tr><tr><td>Overhead, 15%</td><td class="n">150</td></tr><tr><td>Profit, 10% of 1,150</td><td class="n">115</td></tr><tr><td><b>Price before tax</b></td><td class="n"><b>1,265</b></td></tr></tbody></table><p class="note" style="margin-top:12px">The percentages are an example. Find yours with the <a href="/contractors/hourly-rate-calculator/">hourly rate</a> and <a href="/contractors/markup-margin-calculator/">markup</a> calculators.</p>'],
      ['What gets forgotten most often', '<ul class="list"><li>Protecting floors, doors and the elevator.</li><li>A dumpster or skip, and carrying waste down the stairs.</li><li>Primer between coats.</li><li>Window and door reveals, corner beads, trims.</li><li>Drying time, when the crew cannot work.</li><li>Trimming doors after the floor level rises.</li><li>Final cleaning and small fixes after handover.</li></ul>'],
      ['Why contractors lose bids', '<ul class="list"><li>The offer arrives too late, and the client has already agreed with whoever answered first.</li><li>One total with no explanation. The client cannot compare the content, so they compare only the price.</li><li>It is unclear what is not included, which makes people suspicious.</li><li>Nobody calls afterwards to ask whether there are questions.</li></ul>']
    ],
    faq: [['How long does it take to prepare an estimate?', 'A few hours for one room or a bathroom, and usually a full working day for an apartment if you measure the quantities yourself. A template and your own price list cut the time a lot.'],
      ['Should I charge for an estimate?', 'Most contractors give a rough price free of charge. For a detailed estimate with quantities you can ask for a fee and deduct it if the client orders the work. Just say so in advance.'],
      ['How much contingency is normal?', 'Common figures are 5–10% for finishing a new building and 10–15% for renovating an old one. The less you can see before you start, the more you need.']]
  },
  takeoff: {
    title: 'Quantity Takeoff: How to Do It from Drawings, with Example', card: 'Areas, perimeters and counts without mistakes',
    desc: 'How to do a quantity takeoff from drawings: scale, floor, wall and ceiling areas, openings, perimeters and a bill of quantities. With a worked room example.',
    h1: 'How to do a quantity takeoff from drawings', alt: 'Hand highlighting a room in yellow on a paper floor plan',
    lead: 'If the quantity is wrong, the price is wrong, however good your rates are. Here is a simple routine that works for an apartment or a house.',
    secs: [
      ['Step by step', '<ol class="gsteps"><li><h3>Check the scale</h3><p>Pick one known dimension, such as a door width, and measure it on the drawing. PDFs are often shrunk when printed, so 1:50 or 1/4 in = 1 ft may no longer be true.</p></li><li><h3>Number the rooms</h3><p>Use the same numbers on the plan and in your table. Color each room once it is counted.</p></li><li><h3>Measure floors and ceilings</h3><p>Length × width. Split irregular rooms into rectangles.</p></li><li><h3>Measure the walls</h3><p>Perimeter × height, minus openings. Take the height from the section drawing, not from the plan.</p></li><li><h3>Count lengths and pieces</h3><p>Baseboards, corner beads, reveals and joints by length. Doors, outlets and lights by the piece.</p></li><li><h3>Write the bill of quantities</h3><p>For each item: description, unit, quantity and the room it came from. Keep waste separate, with the materials.</p></li><li><h3>Check it another way</h3><p>The floor areas of all rooms should add up to roughly the apartment\'s documented area. If they differ by more than a few percent, look for the mistake.</p></li></ol>'],
      ['Example: a 4 × 3 m room, 2.7 m high', '<table><tbody><tr><td>Floor and ceiling: 4 × 3</td><td class="n">12.0 m² each</td></tr><tr><td>Walls: 2 × (4 + 3) × 2.7</td><td class="n">37.8 m²</td></tr><tr><td>Door 0.9 × 2.1 and window 1.5 × 1.4</td><td class="n">− 4.0 m²</td></tr><tr><td><b>Walls without openings</b></td><td class="n"><b>33.8 m²</b></td></tr><tr><td>Baseboard: 14 − 0.9</td><td class="n">13.1 m</td></tr></tbody></table><p class="note" style="margin-top:12px">The method is the same in feet. This table, with formulas, is on the “Quantities” sheet of the <a href="/contractors/estimate-template/">estimate template</a>.</p>'],
      ['Common mistakes', '<ul class="list"><li>Measuring from a PDF without checking the scale.</li><li>Subtracting openings but forgetting the reveals.</li><li>Counting the same area twice, in the room and in the hallway.</li><li>Adding waste to the labor quantity. Labor follows the real area, while materials include waste.</li><li>Not comparing the plan, the section and the specification, which sometimes contradict each other.</li></ul>'],
      ['What a bill of quantities is for', '<p>A bill of quantities (BOQ) lists every work item with its unit and quantity but without prices. When all contractors price the same bill, offers can be compared fairly. For the contractor it becomes the base of the estimate, and it helps agree on change orders because everyone can see what was included at the start.</p>']
    ],
    faq: [['Do I subtract windows and doors when painting?', 'For materials, yes. For labor many contractors do not deduct small openings, because cutting in around them takes just as long. Choose one rule and write it in the estimate.'],
      ['Is a PDF drawing enough?', 'Yes, if it shows at least one clear dimension so you can check the scale. A DWG file or a fully dimensioned drawing is better.'],
      ['What if there are no drawings?', 'Measure the rooms with a laser meter and sketch a simple plan with dimensions and heights. That is enough for quantities.']]
  }
};
