/* ── ARTICLES DATA ── */
const articles = [
	{
		id: 1,
		idx: "AUTHOR",
		category: "intro",
		source: "SKY",
		sourceClass: "src-intro",
		time: "2026-08-13T00:00",
		timeAgo: "SINCE 2026",
		title: "Meet Sky — Software Engineer",
		description: "👋 Welcome to Terminal News! I'm Sky, a software engineer passionate about frontend development and user experience design. Born March 16, hailing from Bekasi, Indonesia. I love exploring the hidden corners of computer science and sharing knowledge about lesser-known IT concepts that actually matter.\n\nThis feed is dedicated to unraveling the mysteries of technology — from compiler optimization tricks to architectural patterns nobody talks about. Whether you're curious about memory management, networking protocols, or advanced JavaScript concepts, you'll find deep dives here.",
		rating: 5.0,
		reads: 24100,
		readTime: 5,
		tags: ["software", "engineer","frontend", "ui/ux", "deep-dives"],
		isNew: false,
		isHot: false
	},
	{
		id: 2,
		idx: "№ 01",
		category: "js",
		source: "DEEP TECH",
		sourceClass: "src-js",
		time: "2026-08-13T14:22",
		timeAgo: "JUST NOW",
		title: "Understanding Event Loop: Why setTimeout(0) Doesn't Execute Immediately",
		description: "The event loop is the heart of JavaScript's concurrency model. But most developers don't truly understand it. We dive deep into macrotasks, microtasks, and why promises always beat setTimeout. Includes a live visualization of the call stack, task queue, and microtask queue to see exactly when your code executes.",
		rating: 4.9,
		reads: 28400,
		readTime: 10,
		tags: ["event-loop", "async", "concurrency"],
		isNew: true,
		isHot: false
	},
	{
		id: 3,
		idx: "№ 02",
		category: "js",
		source: "DEEP TECH",
		sourceClass: "src-js",
		time: "2026-08-13T13:08",
		timeAgo: "1 HOUR AGO",
		title: "Closures and Scope Chains: Memory Leaks You Don't Know About",
		description: "Closures capture their lexical environment—but capturing too much can leak memory. We explore the scope chain, closure mechanisms, and why holding references to DOM nodes inside closures keeps entire pages in memory. Real-world examples from React hooks and event listeners.",
		rating: 4.8,
		reads: 19200,
		readTime: 8,
		tags: ["closures", "memory", "scope"],
		isNew: false,
		isHot: false
	},
	{
		id: 4,
		idx: "№ 03",
		category: "js",
		source: "DEEP TECH",
		sourceClass: "src-js",
		time: "2026-08-13T11:34",
		timeAgo: "3 HOURS AGO",
		title: "Prototypal Inheritance vs Class Syntax: What Actually Happens",
		description: "ES6 classes look nice, but they're syntactic sugar over prototype chains. Understanding the actual mechanism—[[Prototype]], prototype.constructor, Object.create()—reveals why inheritance can be elegant or nightmarish. We explore prototype pollution vulnerabilities and why class hierarchies sometimes fail.",
		rating: 4.7,
		reads: 16800,
		readTime: 9,
		tags: ["prototypes", "oop", "es6"],
		isNew: false,
		isHot: false
	},
	{
		id: 5,
		idx: "№ 04",
		category: "js",
		source: "DEEP TECH",
		sourceClass: "src-js",
		time: "2026-08-13T09:18",
		timeAgo: "5 HOURS AGO",
		title: "This Binding in JavaScript: call, apply, bind Demystified",
		description: "The this keyword confuses everyone. But understanding how it's determined at runtime—and how call, apply, and bind override it—unlocks elegant patterns. We trace through execution contexts, arrow functions vs regular functions, and why method references break without binding.",
		rating: 4.9,
		reads: 22100,
		readTime: 7,
		tags: ["this", "execution-context", "functions"],
		isNew: false,
		isHot: true
	},
	{
		id: 6,
		idx: "№ 05",
		category: "js",
		source: "DEEP TECH",
		sourceClass: "src-js",
		time: "2026-08-13T07:05",
		timeAgo: "7 HOURS AGO",
		title: "Async/Await Under the Hood: Generator Functions and State Machines",
		description: "Async/await is built on top of generators. Understanding the transformation—how await pauses execution and resumes with values—reveals the elegance underneath. We implement a simplified version of async/await, explore generator delegation, and see why this abstraction works perfectly for asynchronous code.",
		rating: 4.8,
		reads: 31200,
		readTime: 11,
		tags: ["async", "generators", "promises"],
		isNew: false,
		isHot: false
	},
	{
		id: 7,
		idx: "№ 06",
		category: "js",
		source: "DEEP TECH",
		sourceClass: "src-js",
		time: "2026-08-12T22:42",
		timeAgo: "1 DAY AGO",
		title: "Hoisting Explained: Variable and Function Declarations",
		description: "Hoisting is not that your code gets moved. It's that declarations are processed before execution. The temporal dead zone (TDZ) makes let and const different from var. We explore how the parser distinguishes function declarations from function expressions, and why undefined vs ReferenceError matters.",
		rating: 4.6,
		reads: 18500,
		readTime: 6,
		tags: ["hoisting", "tdz", "declarations"],
		isNew: false,
		isHot: false
	},
	{
		id: 8,
		idx: "№ 07",
		category: "js",
		source: "DEEP TECH",
		sourceClass: "src-js",
		time: "2026-08-12T19:11",
		timeAgo: "1 DAY AGO",
		title: "Property Descriptors and Object.defineProperty: Metaprogramming",
		description: "Every property on an object has descriptors: value, writable, enumerable, configurable. Object.defineProperty lets you create computed properties, readonly fields, and hidden attributes. This is how libraries implement reactivity (Vue, MobX) and how Object.freeze actually works.",
		rating: 4.7,
		reads: 14300,
		readTime: 8,
		tags: ["metaprogramming", "descriptors", "reactivity"],
		isNew: false,
		isHot: false
	},
	{
		id: 9,
		idx: "№ 08",
		category: "js",
		source: "DEEP TECH",
		sourceClass: "src-js",
		time: "2026-08-12T16:00",
		timeAgo: "2 DAYS AGO",
		title: "Proxy and Reflect: Intercepting Everything",
		description: "Proxies let you intercept all operations on objects: get, set, deleteProperty, has, and more. Combined with Reflect, you can build reactivity systems, validation layers, and logging middleware transparently. We build a reactive object and explore why Proxy can't intercept everything.",
		rating: 4.8,
		reads: 21700,
		readTime: 9,
		tags: ["proxy", "reflect", "metaprogramming"],
		isNew: false,
		isHot: false
	},
	{
		id: 10,
		idx: "№ 09",
		category: "js",
		source: "DEEP TECH",
		sourceClass: "src-js",
		time: "2026-08-12T12:30",
		timeAgo: "2 DAYS AGO",
		title: "WeakMap and WeakSet: Memory Management Primitives",
		description: "Unlike Map and Set, WeakMap keys can be garbage collected. This enables patterns like DOM node caching, component state storage, and leak-free observer lists. Understanding weak references changes how you think about memory management in JavaScript.",
		rating: 4.6,
		reads: 12800,
		readTime: 6,
		tags: ["weakmap", "memory", "collections"],
		isNew: false,
		isHot: false
	},
	{
		id: 11,
		idx: "№ 10",
		category: "js",
		source: "DEEP TECH",
		sourceClass: "src-js",
		time: "2026-08-12T08:14",
		timeAgo: "3 DAYS AGO",
		title: "Symbol: The Misunderstood Primitive Type",
		description: "Symbols are truly unique identifiers that can't be accidentally overwritten. They enable private properties, well-known symbols (Symbol.iterator, Symbol.toStringTag), and safe property keys. We explore how symbols power for..of loops and custom toString representations.",
		rating: 4.7,
		reads: 15600,
		readTime: 7,
		tags: ["symbol", "uniqueness", "iterators"],
		isNew: false,
		isHot: false
	},
	{
		id: 12,
		idx: "№ 11",
		category: "js",
		source: "DEEP TECH",
		sourceClass: "src-js",
		time: "2026-08-11T14:00",
		timeAgo: "3 DAYS AGO",
		title: "Iterators and Generators: Building Lazy Sequences",
		description: "Iterators are objects with a next() method. Generators are functions that yield values lazily. Combined, they enable infinite sequences, memory-efficient data streams, and the foundation of async generators. We build a range generator and explore why laziness matters.",
		rating: 4.8,
		reads: 19400,
		readTime: 10,
		tags: ["generators", "iterators", "lazy"],
		isNew: false,
		isHot: false
	},
	{
		id: 13,
		idx: "№ 12",
		category: "js",
		source: "DEEP TECH",
		sourceClass: "src-js",
		time: "2026-08-10T19:25",
		timeAgo: "4 DAYS AGO",
		title: "Promise Internals: States, Resolution, and Chaining",
		description: "Promises have three states: pending, fulfilled, rejected. But how resolution actually works—with resolution procedures, thenable handling, and async/await integration—is less obvious. We trace through promise chaining to understand why .catch() is never called for synchronous errors.",
		rating: 4.9,
		reads: 26800,
		readTime: 11,
		tags: ["promises", "async", "state"],
		isNew: false,
		isHot: false
	},
	{
		id: 14,
		idx: "№ 13",
		category: "js",
		source: "DEEP TECH",
		sourceClass: "src-js",
		time: "2026-08-10T11:15",
		timeAgo: "4 DAYS AGO",
		title: "Array Methods: map, filter, reduce and Functional Composition",
		description: "map, filter, and reduce are not just convenient—they're functional programming primitives. Understanding how they compose, chain, and enable data transformations teaches you to think declaratively. We build custom versions and explore why flatMap matters.",
		rating: 4.7,
		reads: 23100,
		readTime: 8,
		tags: ["functional", "arrays", "composition"],
		isNew: false,
		isHot: false
	},
	{
		id: 15,
		idx: "№ 14",
		category: "js",
		source: "DEEP TECH",
		sourceClass: "src-js",
		time: "2026-08-09T22:30",
		timeAgo: "5 DAYS AGO",
		title: "String Interning and Template Literals Performance",
		description: "JavaScript engines intern strings to save memory—identical strings point to the same memory address. But template literals create new strings. We explore string pooling, the SameValue algorithm, and why string comparison isn't always O(1).",
		rating: 4.6,
		reads: 9800,
		readTime: 5,
		tags: ["strings", "performance", "memory"],
		isNew: false,
		isHot: false
	},
	{
		id: 16,
		idx: "№ 15",
		category: "js",
		source: "DEEP TECH",
		sourceClass: "src-js",
		time: "2026-08-09T16:45",
		timeAgo: "5 DAYS AGO",
		title: "Destructuring and Pattern Matching: Deep Dive",
		description: "Destructuring isn't just syntax sugar—it's pattern matching that works with nested objects, arrays, and rest parameters. We explore how destructuring drives modern JavaScript idioms, enables swapping without temp variables, and powers function parameter defaults.",
		rating: 4.8,
		reads: 17300,
		readTime: 7,
		tags: ["destructuring", "patterns", "syntax"],
		isNew: false,
		isHot: false
	},
	{
		id: 17,
		idx: "№ 16",
		category: "js",
		source: "DEEP TECH",
		sourceClass: "src-js",
		time: "2026-08-08T13:20",
		timeAgo: "6 DAYS AGO",
		title: "this Context in Arrow Functions vs Regular Functions",
		description: "Arrow functions don't have their own this—they inherit from the enclosing scope. This simple rule changes everything: no need for .bind() in methods, but you can't use arrow functions as constructors. We trace lexical this binding through nested scopes.",
		rating: 4.7,
		reads: 20400,
		readTime: 6,
		tags: ["arrow-functions", "this", "binding"],
		isNew: false,
		isHot: false
	},
	{
		id: 18,
		idx: "№ 17",
		category: "js",
		source: "DEEP TECH",
		sourceClass: "src-js",
		time: "2026-08-08T10:00",
		timeAgo: "6 DAYS AGO",
		title: "Microtasks vs Macrotasks: The Complete Picture",
		description: "The event loop has two queues: macrotasks (setTimeout, I/O) and microtasks (promises, queueMicrotask). Microtasks always drain before the next macrotask. This explains why promise callbacks execute before setTimeout, and why UI updates can lag.",
		rating: 4.9,
		reads: 24600,
		readTime: 9,
		tags: ["event-loop", "async", "performance"],
		isNew: false,
		isHot: true
	},
	{
		id: 19,
		idx: "№ 18",
		category: "js",
		source: "DEEP TECH",
		sourceClass: "src-js",
		time: "2026-08-07T15:30",
		timeAgo: "7 DAYS AGO",
		title: "Nullish Coalescing and Optional Chaining: Handling Missing Data",
		description: "?? (nullish coalescing) only triggers for null/undefined, not falsy values. ?. (optional chaining) safely accesses nested properties without throwing. Together, they enable elegant defensive coding. We explore when to use them over || and &&.",
		rating: 4.6,
		reads: 13200,
		readTime: 5,
		tags: ["operators", "null-safety", "es2020"],
		isNew: false,
		isHot: false
	},
	{
		id: 20,
		idx: "№ 19",
		category: "js",
		source: "DEEP TECH",
		sourceClass: "src-js",
		time: "2026-08-06T11:45",
		timeAgo: "8 DAYS AGO",
		title: "Type Coercion and the Equality Operators: == vs ===",
		description: "== coerces types in unexpected ways. [1] == '1' is true, but null == undefined is also true. Understanding the abstract equality algorithm explains these quirks. We explore why using === is safer, but knowing == helps debug weird bugs.",
		rating: 4.8,
		reads: 18900,
		readTime: 7,
		tags: ["coercion", "equality", "types"],
		isNew: false,
		isHot: false
	},
	{
		id: 21,
		idx: "№ 20",
		category: "js",
		source: "DEEP TECH",
		sourceClass: "src-js",
		time: "2026-08-05T09:15",
		timeAgo: "9 DAYS AGO",
		title: "Built-in Objects You Never Use: Map, Set, and Beyond",
		description: "Beyond Map and Set, JavaScript has many built-in objects: Date, RegExp, Error hierarchies, Intl for localization. We explore their hidden features: Map.prototype.entries(), Set intersection/union patterns, and why RegExp global state is dangerous.",
		rating: 4.7,
		reads: 11400,
		readTime: 8,
		tags: ["builtins", "collections", "stdlib"],
		isNew: false,
		isHot: false
	}
];

/* ── LIVE CLOCK ── */
const clock = document.getElementById("clock");
function tick() {
	const d = new Date();
	clock.textContent = [d.getHours(), d.getMinutes(), d.getSeconds()]
		.map((n) => String(n).padStart(2, "0"))
		.join(":");
}
tick();
setInterval(tick, 1000);

/* ── LIVE SYSTEM STATS ── */
const cpuEl = document.getElementById("cpu");
const memEl = document.getElementById("mem");
const liveReaders = document.getElementById("live-readers");

setInterval(() => {
	cpuEl.textContent =
		String(Math.floor(2 + Math.random() * 15)).padStart(2, "0") + "%";
	memEl.textContent =
		String(Math.floor(55 + Math.random() * 15)).padStart(2, "0") + "%";
	if (liveReaders) {
		const n = 700 + Math.floor(Math.random() * 400);
		liveReaders.textContent = n.toLocaleString();
	}
}, 2400);

/* ── RENDER ARTICLES ── */
function renderArticles() {
	const feed = document.getElementById("feed");
	feed.innerHTML = "";

	articles.forEach((article) => {
		const articleEl = document.createElement("article");
		articleEl.className = article.category === "intro" ? "card card-intro" : "card";
		articleEl.dataset.cat = article.category;
		articleEl.dataset.rating = article.rating;
		articleEl.dataset.reads = article.reads;
		articleEl.dataset.time = article.readTime;

		let badgeHTML = "";
		if (article.isNew) badgeHTML = '<span class="badge badge-new">NEW</span>';
		if (article.isHot) badgeHTML = '<span class="badge badge-hot">HOT</span>';

		const tagsHTML = article.tags
			.map((tag) => `<span class="tag">${tag}</span>`)
			.join("");

		articleEl.innerHTML = `
			<header class="card-h">
				<span class="idx">${article.idx}</span>
				<span class="src ${article.sourceClass}">${article.source}</span>
				<time datetime="${article.time}">${article.timeAgo}</time>
				${badgeHTML}
			</header>
			<h2>${article.title}</h2>
			<p>${article.description}</p>
			<footer class="card-f">
				<span class="meta"><span class="ico">★</span> ${article.rating}</span>
				<span class="meta"><span class="ico">◎</span> ${(article.reads / 1000).toFixed(1)}K</span>
				<span class="meta"><span class="ico">⌖</span> ${article.readTime} MIN</span>
				<span class="tags">${tagsHTML}</span>
			</footer>
		`;

		feed.appendChild(articleEl);
	});
}

renderArticles();

/* ── UPDATE CARD REFERENCES ── */
let cards = document.querySelectorAll(".card");

/* ── SPARKLINE ── */
const sparkLine = document.getElementById("spark-line");
const sparkFill = document.getElementById("spark-fill");
function drawSpark() {
	const pts = [];
	for (let x = 0; x <= 200; x += 8) {
		const y =
			30 +
			Math.sin(x * 0.04 + Date.now() * 0.0008) * 14 +
			(Math.random() - 0.5) * 6;
		pts.push(`${x},${y.toFixed(1)}`);
	}
	sparkLine.setAttribute("points", pts.join(" "));
	sparkFill.setAttribute("points", `0,60 ${pts.join(" ")} 200,60`);
}
drawSpark();
setInterval(drawSpark, 1800);

/* ── FILTERS ── */
const filterEls = document.querySelectorAll("#filters li");

filterEls.forEach((el) => {
	el.addEventListener("click", () => {
		filterEls.forEach((e) => e.classList.remove("active"));
		el.classList.add("active");
		const f = el.dataset.filter;
		cards.forEach((c) => {
			c.classList.toggle("hidden", f !== "all" && c.dataset.cat !== f);
		});
		focusedIdx = 0;
		updateFocus();
	});
});

/* ── SORT ── */
const sortEls = document.querySelectorAll("#sorts li");
const feed = document.getElementById("feed");

sortEls.forEach((el) => {
	el.addEventListener("click", () => {
		sortEls.forEach((e) => e.classList.remove("active"));
		el.classList.add("active");
		const s = el.dataset.sort;
		const arr = Array.from(cards);
		arr.sort((a, b) => {
			if (s === "date") return arr.indexOf(a) - arr.indexOf(b);
			if (s === "rating")
				return parseFloat(b.dataset.rating) - parseFloat(a.dataset.rating);
			if (s === "reads")
				return parseInt(b.dataset.reads) - parseInt(a.dataset.reads);
			if (s === "time") return parseInt(a.dataset.time) - parseInt(b.dataset.time);
		});
		arr.forEach((c) => feed.appendChild(c));
	});
});

/* ── KEYBOARD NAVIGATION ── */
let focusedIdx = 0;
const cmd = document.getElementById("cmd");

function visibleCards() {
	return Array.from(cards).filter((c) => !c.classList.contains("hidden"));
}

function updateFocus() {
	const vis = visibleCards();
	cards.forEach((c) => c.classList.remove("focused"));
	if (vis[focusedIdx]) {
		vis[focusedIdx].classList.add("focused");
		vis[focusedIdx].scrollIntoView({ behavior: "smooth", block: "nearest" });
	}
}

window.addEventListener("keydown", (e) => {
	if (document.activeElement === cmd) {
		if (e.key === "Escape") {
			cmd.blur();
			cmd.value = "";
		}
		return;
	}

	const vis = visibleCards();

	if (e.key === "j" || e.key === "ArrowDown") {
		e.preventDefault();
		focusedIdx = Math.min(vis.length - 1, focusedIdx + 1);
		updateFocus();
	}
	if (e.key === "k" || e.key === "ArrowUp") {
		e.preventDefault();
		focusedIdx = Math.max(0, focusedIdx - 1);
		updateFocus();
	}
	if (e.key === "m") {
		if (vis[focusedIdx]) vis[focusedIdx].classList.toggle("read");
	}
	if (e.key === "o" || e.key === "Enter") {
		if (vis[focusedIdx]) {
			vis[focusedIdx].style.transform = "scale(0.98)";
			setTimeout(() => (vis[focusedIdx].style.transform = ""), 150);
		}
	}
	if (e.key === "/") {
		e.preventDefault();
		cmd.focus();
	}
	if (e.key === "r") {
		cards.forEach((c) => c.classList.remove("read"));
	}
});

updateFocus();

/* ── CARD CLICK FOCUS ── */
cards.forEach((c, i) => {
	c.addEventListener("click", () => {
		const vis = visibleCards();
		focusedIdx = vis.indexOf(c);
		updateFocus();
	});
});

/* ── COMMAND PROMPT ── */
cmd.addEventListener("keydown", (e) => {
	if (e.key === "Enter") {
		const v = cmd.value.toLowerCase().trim();
		if (v.startsWith("filter ") || v.startsWith("f ")) {
			const tag = v.split(" ")[1];
			const btn = Array.from(filterEls).find((el) => el.dataset.filter === tag);
			if (btn) btn.click();
		} else if (v === "mark all read") {
			cards.forEach((c) => c.classList.add("read"));
		} else if (v === "unread" || v === "reset") {
			cards.forEach((c) => c.classList.remove("read"));
		} else if (v) {
			// search by keyword
			cards.forEach((c) => {
				const t = (
					c.querySelector("h2").textContent +
					" " +
					c.querySelector("p").textContent
				).toLowerCase();
				c.classList.toggle("hidden", !t.includes(v));
			});
		}
		cmd.value = "";
	}
});

/* ── CMD+K SHORTCUT ── */
window.addEventListener("keydown", (e) => {
	if ((e.metaKey || e.ctrlKey) && e.key === "k") {
		e.preventDefault();
		cmd.focus();
	}
});
