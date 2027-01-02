import { getJereUrl, getJereGuideUrl } from "@/app/lib/jereDomain";
import { getProduct } from "@/app/lib/products";
import { SITE_URL } from "@/app/lib/site";
import { jereSocialLinks } from "@/app/lib/jereSocial";

export const JERE_REVIEWED = "2026-12-28";
export const JERE_REVIEWED_LABEL = new Intl.DateTimeFormat("en-GB", { dateStyle: "long", timeZone: "UTC" }).format(new Date(JERE_REVIEWED));
export const JERE_DESCRIPTION = "Jèrè (Jere) is business management software for small businesses in Nigeria and across Africa. Know what your shop really makes, after every cost: record each sale and see what remains after the goods' cost and your expenses. Combine five business modes (Product, Online, Service, Deals and Production) to manage sales, stock, orders, delivery, jobs, invoices, deposits, deals, ingredients, costs and estimated profit. Product sales and other supported entries can be recorded offline.";
export const JERE_OFFLINE_ANSWER = "Jèrè (Jere) helps small shops in Nigeria record sales without internet. Open Sell online first to save your products on that phone. Offline entries stay on the phone and send automatically when the connection returns. They count in your business records once sent.";
export const jereOfflineSteps = [
  { title: "Prepare Sell while online", text: "Sign in to Jèrè on the phone you will use. Open Sell and let your products and customer names load. Open Today and Owing online with your PIN set if you want saved figures too." },
  { title: "Disconnect and open Sell", text: "Turn off Wi-Fi and mobile data on that phone. Open Sell from Jèrè. The offline screen uses the copy saved on the phone. Prices and stock are the last saved values, adjusted for entries waiting there." },
  { title: "Record two separate sales", text: "Choose a product and payment method, then record a sale. Wait for “Saved on this phone”. Start another sale and record it separately. Both should appear in Waiting to send. Offline credit sales use customers already saved on the phone." },
  { title: "Check the waiting entries", text: "Reopen Jèrè on the same phone before reconnecting and check Waiting to send. Keep the phone’s browser data. Entries waiting on that phone are not yet part of the shared business records." },
  { title: "Reconnect and check your records", text: "Turn internet access back on and reopen Jèrè. Waiting entries send automatically. If sign-in is requested, sign in again. Once sending finishes, check Sales for both entries. An entry that needs attention stays visible with a reason; resolve it before treating it as sent." },
];
export const JERE_AUDIENCE = "Jèrè is built for shop owners, online sellers, service businesses, dealers who sell for other people, and makers who produce what they sell, with an Africa-first focus. A shop can take WhatsApp orders and offer services in the same business. It is built by SOLFLIGH TECH.";
export { getJereGuideUrl } from "@/app/lib/jereDomain";

export const jereBusinessModes = [
  { id: "product", title: "Product Business", text: "Record sales, manage stock, keep product costs and see estimated profit. Use cash, transfer, POS or customer credit." },
  { id: "online", title: "Online Business", text: "Record orders from WhatsApp, social media, a website or phone. Track confirmation, packing, delivery, returns and customer refunds." },
  { id: "service", title: "Service Business", text: "Manage customer jobs, quotes, invoices, deposits, payments, job costs and recorded work time. Compare results for your jobs." },
  { id: "deals", title: "Deals", text: "Sell an item for someone else, such as a car or a plot of land. Keep the difference between the buyer's price and the seller's price, or take a fixed fee, and see what each deal kept after its costs." },
  { id: "production", title: "Production Business", text: "Buy ingredients or materials and make what you sell. Record what you bought, track what is used or left, and see sales less the ingredients used and your expenses." },
];
export const jereModeSteps = [
  "After creating your business, choose the modes that fit your work. Existing owners can open More, then Business modes.",
  "Select any of Product Business, Online Business, Service Business, Deals and Production Business, or a combination. Online selling shares your existing products and stock.",
  "Choose your main workflow and save. It sets the shortcuts on your home screen and navigation.",
  "Change modes later without deleting records. All your existing workflows remain accessible in More. Mode selection does not change your team permissions.",
];
export const jereWorkflowGuides = [
  { id: "product-sales", title: "Record product sales and keep stock", help: "selling", intro: "Product Business keeps your existing sales, stock, expenses and customer credit records together.", steps: [
    "Open Stock and add each product with its selling price, cost and starting quantity. Record new stock when you buy it.",
    "Open Sell and choose the goods, quantity and payment method. For a credit sale, choose the customer and enter any amount paid now.",
    "Collect later product payments from Owing on the customer’s page. Share receipts yourself using the app you choose.",
    "Review Today and product results. Estimated profit depends on the costs and expenses you record. Prepare Sell online first for supported offline recording.",
  ] },
  { id: "deals", title: "Sell something for someone else with Deals", help: "deals", intro: "A deal is one item you sell for a seller. The buyer's money is held for the seller until you close the deal; only your earning counts. Deals need internet and are for the owner only.", steps: [
    "Open More, then Business modes, and turn on Deals. Then open Deals from More or the bottom bar and add the item, the seller and the buyer.",
    "Choose how you earn on that deal: set your selling price and give the seller their own price, then keep the difference, or take a fixed fee.",
    "Record what the buyer pays and what you pay the seller. What the buyer pays is held for the seller. It is not a sale, income or profit.",
    "Record costs of the deal, such as repairs, or link an expense you already recorded. It counts once in Expenses and shows what the deal really earned.",
    "Close the deal. Your earning is the buyer's price minus the seller's price, or your fixed fee, less its costs. A deal that sells for less than the seller's price shows as a loss. If the buyer has not finished paying, you must write why, and the seller must already be paid in full.",
  ] },
  { id: "production", title: "Make what you sell with Production", help: "production", intro: "Production is for businesses that buy ingredients or materials and make what they sell, such as food, baking, soap or clothes. You do not need exact recipes.", steps: [
    "Open More, then Business modes, and turn on Production business. Ingredients and materials then appear in More. Your products stay on the Sell screen.",
    "Open Ingredients and materials, then Record what I bought. Add a line for each item with how much you bought and what you paid in all, and add transport at the bottom. Transport is saved as an expense.",
    "Bring your ingredient stock down in one of two ways: record that you used some, or count what is left and let Jèrè work out what was used. Counting once a week is enough for most businesses.",
    "Open See my results to compare sales with the ingredients used and your expenses. Buying an ingredient is not a cost until it is used, so spending and what is left are shown apart. The figures are only as fresh as your last count.",
    "If you make a product only when someone orders it, open it from Stock and choose This product is made to order. It then shows no count and never appears as out of stock.",
  ] },
  { id: "online-orders", title: "Take an online order through to delivery", help: "orders", intro: "Orders are entered by the owner or a manager. This workflow does not automatically import messages or orders from other platforms.", steps: [
    "Open More, then Online orders, and choose New online order. Add the customer, order channel, products, agreed prices and pickup or delivery details. Include any delivery charge paid by the customer.",
    "Save a draft while checking the order. Drafts do not reserve stock, record a sale or change money figures.",
    "Confirm the order when the customer is ready. Confirmation records one sale and deducts stock. Choose cash, transfer or POS for a full payment, or unpaid / pay on delivery / part-paid for customer credit.",
    "Record later credit payments on the customer’s page. Product debts are shared across that customer’s credit sales, so the order shows what was paid at confirmation rather than a current amount owed for that order alone.",
    "Update packing, dispatch and delivery, or collection for pickup. These updates do not record another sale or payment. Record what you pay a courier separately in Expenses.",
  ] },
  { id: "service-jobs", title: "Manage a service job, deposit and invoice", help: "services", intro: "Quotes describe agreed or proposed work. Money received, earned service income and job results are shown separately.", steps: [
    "Open More, then Service jobs, and add a job with its customer, title, optional quote, due date and work notes. Saving a job or quote does not record a sale or payment.",
    "Issue an invoice for the agreed amount. You can issue it before work is completed, then record a deposit or part-payment on that invoice. Jèrè records money received; it does not charge the customer.",
    "Mark the job completed when the work is done. Its active invoice then counts as earned service income. If the job was already completed, issuing the invoice records that income. Completing a job without an invoice does not create service income.",
    "Record later service payments on the invoice, rather than using the product-debt payment form. Later collections do not become another sale.",
    "Link recorded expenses to the job or record a new job expense once. Record time worked separately. Job results show earned invoice income less assigned costs; time alone does not create wages, and unassigned overhead or unrecorded costs are excluded.",
  ] },
  { id: "regular-customers", title: "Bill customers who pay every day, week or month", help: "regular-customers", intro: "A regular customer is one you serve on a schedule, such as a chef who cooks for a family every week. The owner or a manager runs regular customers, and it needs internet.", steps: [
    "Open More, then Regular customers, and add the customer, the service, what they pay and whether they pay every day, week or month. Tick the days the work is done and choose the day they started. A month is counted from that day.",
    "Tap Start on the customer when a new period begins. Jèrè makes one job for those dates, puts your workers on it and issues the invoice in one step. You can start a period up to 31 days early for a customer who pays ahead.",
    "Open the job to record the payment. The list shows who has paid and who still owes for the current period, with customers waiting to be billed at the top.",
    "Save what you charge for each service in My price list. Pick a saved price when you add a job or a regular customer and the name and amount are filled in; you can still change them. Only the owner changes the price list.",
    "For a customer who wants a few days only, add an ordinary service job with its first and last day. A price per day from your price list is multiplied by the days.",
  ] },
  { id: "returns-refunds", title: "Record an online return and any refund", help: "returns", intro: "A return changes the goods and agreed amount. A refund records money you have already given back. They are separate steps.", steps: [
    "Open the confirmed order and find Returns and refunds. Choose the product and quantity returned, or credit a delivery charge. Returns use the original selling price and cannot exceed the goods or delivery charge remaining.",
    "Mark goods as resalable only if they should go back into stock. Their original cost is then reversed. Damaged goods that are not restocked keep their original cost in your results.",
    "Jèrè reduces any eligible unpaid product debt first. The remaining amount becomes a refund you owe the customer. Find outstanding refunds on Today, the customer page or Online orders, then Customer refunds due.",
    "After giving the money back through cash, your bank or a POS reversal, record the amount and method against that return. Part-refunds are supported up to the remaining amount due. Jèrè does not send money or trigger a payment-provider refund.",
    "Returns reduce sales and, for restocked goods, the original item cost on the return date. Actual refunds are money out, not another expense. Keep mistake corrections separate: cancelling a mistaken sale is not a way to record a real return.",
  ] },
];

export const jereFeatures = [
  { title: "Choose how your business works", text: "Combine Product, Online, Service, Deals and Production business modes. Choose a main workflow for your shortcuts and change it later without deleting records.", label: "Business modes" },
  { title: "Sell for someone else", text: "Record a deal for a seller, hold the buyer's money for them, add the deal's costs and see what you kept when you close it.", label: "Deals" },
  { title: "Make what you sell", text: "Record the ingredients you buy, note what is used or count what is left, and see your results after the ingredients used.", label: "Production" },
  { title: "Follow orders from confirmation to delivery", text: "Save drafts without changing stock or money. Confirm once to record the sale, then track packing, dispatch and delivery or pickup separately.", label: "Online orders" },
  { title: "Keep customer jobs and invoices together", text: "Record jobs, quotes, invoices, deposits and part-payments. An active invoice becomes earned service income when its job is completed.", label: "Service jobs & invoices" },
  { title: "Bill regular customers on a schedule", text: "Keep customers who pay every day, week or month. Start a period in one tap to create the job, put your workers on it and issue the invoice. Save your prices once and pick them for new jobs, including jobs that run for several days.", label: "Regular customers & price list" },
  { title: "See the costs behind each job", text: "Assign existing expenses or record a new job expense once, log time worked and compare earned invoice income with assigned costs. Unrecorded costs and unassigned overhead are excluded.", label: "Job costs & time" },
  { title: "Keep returns and refunds clear", text: "When a customer brings something back from a counter sale or an online order, give money back, store credit, or take it off what they owe. Goods go back on the shelf unless marked damaged. Staff can record counter returns only if you switch it on.", label: "Returns & refunds" },
  { title: "Keep trading without internet", text: "Record sales, customer payments, expenses and new products offline. Entries wait on your phone and send automatically when the connection returns.", label: "Works offline" },
  { title: "Record every sale", text: "Cash, transfer, POS or credit. Record part-payments and share a receipt through WhatsApp or another app you choose.", label: "Sales & receipts" },
  { title: "Your top items, one tap away", text: "Your six most-sold products sit at the top of Sell. One tap adds one to the sale. This also works offline.", label: "Top items" },
  { title: "Agree a price at the counter", text: "Change an item's price right on its row in the sale. The listed price stays beside it, and one tap puts it back.", label: "Agreed price" },
  { title: "Sell by the carton or the piece", text: "Give a product cartons or packs, each with its own size and price, then sell a full carton or a single piece. Stock stays counted in pieces. Off by default: switch it on in Business modes.", label: "Cartons, packs & pieces" },
  { title: "Retail and wholesale prices", text: "Give a product a wholesale price and switch a sale to wholesale on Sell. Off by default. Cashiers can sell at wholesale only if you allow it.", label: "Wholesale prices" },
  { title: "Sizes and colours", text: "Keep one product in several sizes or colours, each with its own stock and price.", label: "Sizes & colours" },
  { title: "Scan barcodes", text: "Scan a product's barcode to add it to a sale. Camera scanning works in Chrome on Android; a hand-held scanner works anywhere.", label: "Barcode scanning" },
  { title: "Print receipts on a Bluetooth printer", text: "Connect a 58 or 80 mm Bluetooth receipt printer and print a receipt after each sale. Works in Chrome on Android and in the Android app only.", label: "Receipt printers" },
  { title: "Know what is on the shelf", text: "Keep a stock list, record restocking and spot products running low before the next customer asks for them.", label: "Stock" },
  { title: "Type your stock in plain words", text: "Write up to 30 products at a time, one on each line with the buying price, selling price and how many you have. Check the list Jèrè makes, correct anything that is wrong, then save. You get a warning if a selling price is below cost. For the owner or a manager; saving needs internet.", label: "Type your stock" },
  { title: "Keep expenses in the picture", text: "Record transport, electricity, rent and other business costs. Set reminders for expenses that come round regularly.", label: "Expenses" },
  { title: "Remember who owes you", text: "Keep customer debts and payments together. See what is still owed and send a reminder yourself.", label: "Customer debts" },
  { title: "Give your team the right access", text: "Invite a cashier or manager by code and choose what they can see. Cashiers can record sales without seeing your costs or profit. A manager can also record expenses, stock, service jobs, invoices and online orders, but cannot see profit, cancel records or pay money back.", label: "Team access" },
  { title: "Lock the app with a PIN", text: "Set a 4-digit PIN so someone who picks up your phone cannot open your records. Jèrè asks for it after you have been away for a short time. After five wrong tries in a row the PIN is blocked and only your password opens Jèrè.", label: "App lock" },
  { title: "Track what you owe suppliers", text: "Keep supplier credit and payments together. See who you still need to pay and how much is outstanding.", label: "Supplier debts" },
  { title: "Check the cash before you close", text: "Enter the cash you counted and compare it with what your records say you should have. See the amount that matches, is short or is extra.", label: "Cash checks" },
  { title: "See which products make you money", text: "Find your best earners, products sold below cost and stock that has not sold. Compare your business figures by day, week, month or year.", label: "Profit & reports" },
  { title: "Get a summary at closing time", text: "Set your closing time and, on a day with sales, you get one message on your phone with what you sold and your estimated profit. Owner only; turn it on in More. If the phone cannot get notifications, the same line shows as a card on Today.", label: "Closing-time summary" },
  { title: "Catch up on yesterday", text: "If no sales were recorded yesterday, Today offers to add them now, dated yesterday. If you were closed, say so and the card goes away.", label: "Yesterday catch-up" },
  { title: "One thing worth a look each day", text: "At most one card a day on Today for the owner: a product whose latest sale was below its cost, money a customer has owed for 14 days or more, or a product about to run out.", label: "jèrè noticed" },
  { title: "Find what needs attention", text: "A business check-up uses your records to show what is going well and what needs a look. You can also choose to receive a weekly email summary.", label: "Business check-up" },
  { title: "Keep track of staff pay", text: "List who you pay, how much and when it is due. Record a payment as a staff expense when you pay them.", label: "Staff pay" },
  { title: "Keep capital separate from earnings", text: "Record money you put into the business, loans, repayments and money taken out. Keep those movements separate from sales and estimated profit.", label: "Business capital" },
];

export const jereQuestions = [
  { question: "Can I combine product, online, service, deals and production modes?", answer: "Yes. Open More, then Business modes, select the modes you use and choose your main workflow. It changes shortcuts, not records or team permissions. Existing records remain accessible in More." },
  { question: "When does an online order become a sale?", answer: "When the owner confirms it. Saving a draft does not reserve stock or record money. Confirmation records one sale and deducts stock. Packing and delivery updates do not record a second sale or collect payment." },
  { question: "Can a customer pay a deposit before a service job is completed?", answer: "Yes. Issue the agreed service invoice and record the deposit on it. The deposit is money received. The invoice becomes earned service income when the job is completed; later payments reduce its balance without becoming another sale." },
  { question: "Does Jèrè automatically send customer refunds?", answer: "No. Jèrè records money you have already returned by cash, transfer or POS reversal. Record the goods or delivery credit first, then record full or partial refunds against the amount still due. Any eligible unpaid product debt is reduced before a cash refund becomes due." },
  { question: "Can cashiers or managers handle service jobs, online orders or refunds?", answer: "A manager can record service jobs, invoices, the payments on them and online orders up to delivery. A cashier cannot. Business mode settings, Deals, cancellations and refunds on invoices and online orders are owner-only. Returns on counter sales are owner-only unless you let staff record them. Cashiers retain their existing product sales and permitted customer-payment access. Choosing a mode does not grant new permissions." },
  { question: "What app can I use to record sales offline for my small shop in Nigeria?", answer: JERE_OFFLINE_ANSWER },
  { question: "What is Jèrè?", answer: "Jèrè (Jere) brings product sales, online orders, service jobs, deals and production into one business, alongside stock, expenses, customer balances and estimated profit. Choose or combine five business modes: Product, Online, Service, Deals and Production. It is built by SOLFLIGH TECH with an Africa-first focus." },
  { question: "Can I sign up now?", answer: "Yes. Jèrè is open for sign-up in early access. Choose Create your account to get started, or sign in if you already have an account. We will tell you before we start to charge." },
  { question: "Does Jèrè work without internet?", answer: "Yes. You can record product sales, product customer payments, expenses and new products offline, check saved stock, and read saved Today and Owing figures with your PIN. Open Jèrè online first so it can save a copy on your phone. Entries send automatically when you reconnect and only then count in your business records. Saved figures show when they were last updated." },
  { question: "What still needs internet?", answer: "Business mode changes, deals, service jobs, regular customers, invoices, deposits, job costs and time, online orders, delivery updates, returns and refunds need internet. Adding a new customer, changing an existing product’s price or stock, cancelling a sale, and changing your PIN or account also need internet. Offline credit sales use customers already saved on your phone. Keep entries waiting to send on that phone until they have been sent; clearing browser storage can remove them." },
  { question: "Can I download my records?", answer: "Yes. Open My data and account in Jèrè to download your business records." },
  { question: "Is money collected the same as profit?", answer: "Money collected and profit answer different questions. Product sales count when recorded, and online order sales count when confirmed. Service invoices count as earned income on job completion; earlier deposits are money in, not earned income. Costs, expenses and recorded returns affect your estimated profit. Later payments do not create another sale. Your estimate depends on the records you enter." },
  { question: "Can my cashier use Jèrè without seeing my profit?", answer: "Yes. You can invite a cashier by code and choose their access. Cashiers can record sales without seeing your costs or profit." },
  { question: "Do I need to download an app?", answer: "Jèrè runs in your browser. You can also add it to your phone’s home screen." },
];

export function jereApplicationSchema() {
  const home = getJereUrl();
  return {
    "@context": "https://schema.org", "@type": "SoftwareApplication",
    "@id": `${home}#application`, name: "Jèrè", alternateName: "Jere",
    applicationCategory: "BusinessApplication", operatingSystem: "Web",
    description: JERE_DESCRIPTION, url: home,
    featureList: jereFeatures.map(f => `${f.label}: ${f.text}`),
    image: `${SITE_URL}/projects/profitpilot/today.jpg`,
    publisher: { "@type": "Organization", name: "SOLFLIGH TECH", url: SITE_URL },
    sameAs: jereSocialLinks.map(link => link.href),
  };
}

/** Public product information, shared with the visible guide. No agent instructions. */
export function jereFactsMarkdown(full = false) {
  const app = getProduct("profitpilot")!;
  const links = `- [Website](${getJereUrl()})\n- [Product guide](${getJereGuideUrl()})\n- [Create your account](${app.ctaHref})\n- [Sign in](${app.appUrl}sign-in)\n- [Help](${app.appUrl}help)\n- [Privacy](${app.appUrl}privacy)\n- [Terms](${app.appUrl}terms)`;
  return `# Jèrè (Jere)\n\n> ${JERE_DESCRIPTION}\n\n${JERE_AUDIENCE}\n\nStatus: Live / Near Launch. Open for sign-up in early access.\nReviewed: ${JERE_REVIEWED}. Publisher: SOLFLIGH TECH.\n\n## Official links\n${links}\n\n${full ? `## Business modes\n${jereBusinessModes.map(m => `### ${m.title}\n${m.text}`).join("\n\n")}\n\n${jereModeSteps.map((step,i) => `${i+1}. ${step}`).join("\n")}\n\n${jereWorkflowGuides.map(w => `## ${w.title}\n${w.intro}\n\n${w.steps.map((step,i) => `${i+1}. ${step}`).join("\n")}`).join("\n\n")}\n\n## Recording sales offline\n${JERE_OFFLINE_ANSWER}\n\n${jereOfflineSteps.map((step, index) => `### ${index + 1}. ${step.title}\n${step.text}`).join("\n\n")}\n\n## Features\n${jereFeatures.map(f => `### ${f.label}\n${f.text}`).join("\n\n")}\n\n## Questions and limitations\n${jereQuestions.map(q => `### ${q.question}\n${q.answer}`).join("\n\n")}` : `## Detailed product information\n- [Public product facts and answers](${getJereUrl().replace(/\/$/, "")}/llms-full.txt): Features, offline requirements, access and limitations. All facts are also visible in the product guide.`}\n`;
}
