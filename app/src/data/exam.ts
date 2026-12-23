import type { Lang, Question } from '../types/content'
import { modules } from './course'

export interface PoolQuestion {
  q: Question
  moduleId: string
  moduleTitle: string
  competency: string
  lessonTitle: string
  lessonSlug: string
  moduleSlug: string
}

/** Every quiz question in the course, tagged with where it came from. */
export const questionPool: PoolQuestion[] = modules.flatMap((m) =>
  m.lessons.flatMap((lesson) =>
    lesson.blocks.flatMap((b) =>
      b.b === 'quiz'
        ? b.questions.map((q) => ({
            q,
            moduleId: m.id,
            moduleTitle: m.title,
            competency: m.competency,
            lessonTitle: lesson.title,
            lessonSlug: lesson.slug,
            moduleSlug: m.slug,
          }))
        : [],
    ),
  ),
)

/** Deterministic shuffle seeded by a number, so a paper can be reproduced. */
export function shuffleWith<T>(items: T[], seed: number): T[] {
  const out = [...items]
  let s = seed || 1
  for (let i = out.length - 1; i > 0; i--) {
    s = (s * 1103515245 + 12345) % 2147483648
    const j = Math.floor((s / 2147483648) * (i + 1))
    ;[out[i], out[j]] = [out[j], out[i]]
  }
  return out
}

/** Draw a paper, spread as evenly as possible across the chosen modules. */
export function drawPaper(count: number, moduleIds: string[] | null, seed: number): PoolQuestion[] {
  const eligible = moduleIds?.length
    ? questionPool.filter((p) => moduleIds.includes(p.moduleId))
    : questionPool

  if (eligible.length <= count) return shuffleWith(eligible, seed)

  // Round-robin across modules so one big module cannot dominate the paper.
  const byModule = new Map<string, PoolQuestion[]>()
  for (const p of eligible) {
    byModule.set(p.moduleId, [...(byModule.get(p.moduleId) ?? []), p])
  }
  const buckets = [...byModule.values()].map((list, i) => shuffleWith(list, seed + i * 97))

  const picked: PoolQuestion[] = []
  let round = 0
  while (picked.length < count) {
    let addedThisRound = false
    for (const bucket of buckets) {
      if (picked.length >= count) break
      if (bucket[round]) {
        picked.push(bucket[round])
        addedThisRound = true
      }
    }
    if (!addedThisRound) break
    round++
  }
  return shuffleWith(picked, seed + 7)
}

/* ── Structured questions ─────────────────────────────────────
   A/L Paper II asks for written answers, which no auto-marker can
   grade. These give the prompt, the marks, and a model answer the
   student reveals and marks themselves against. */

export interface Structured {
  id: string
  competency: string
  marks: number
  question: string
  /** Code the question refers to. */
  code?: { lang: Lang; text: string }
  /** Bullet points a marker would be looking for. */
  answer: string[]
  /** The finished code, where the question asks for some. */
  answerCode?: { lang: Lang; text: string }
}

export const structuredQuestions: Structured[] = [
  {
    id: 's1',
    competency: '10.1',
    marks: 4,
    question:
      'Distinguish between the Internet and the World Wide Web, giving two differences.',
    answer: [
      'The **Internet** is the worldwide network of connected computers and devices; it originated around **1960** and is based on **hardware**.',
      'The **WWW** is an interconnected system of websites and documents accessed *via* the Internet; it originated in **1989** and is based on **software**.',
      'The Internet uses protocols such as **TCP/IP**; the WWW uses **HTTP/HTTPS**.',
      'The WWW is a **service contained inside** the Internet’s infrastructure, not a synonym for it.',
    ],
  },
  {
    id: 's2',
    competency: '10.1',
    marks: 3,
    question:
      'A web page contains a base HTML file, 4 images, 1 stylesheet and 1 video clip. State how many objects the browser must fetch, and explain your answer.',
    answer: [
      '**7 objects.**',
      'The page refers to **n = 6** embedded objects: 4 images + 1 stylesheet + 1 video.',
      'The browser must also fetch the **base HTML file** itself, giving a total of **n + 1 = 7**.',
      'Each embedded object is referenced by its own **URL** and requested separately.',
    ],
  },
  {
    id: 's3',
    competency: '10.2',
    marks: 6,
    question:
      'A school wants a new website. State three objectives it might have, and for each one give a measurable goal.',
    answer: [
      'Objective: **publish information the office repeats by phone.** Goal: reduce routine office calls by 50% within one term.',
      'Objective: **make results reachable by parents outside the town.** Goal: publish every term-test result online within 24 hours of release.',
      'Objective: **present the school to prospective families.** Goal: 150 visits to the admissions page in the month before applications open.',
      'A goal must carry **a number and a deadline**; an objective states direction only.',
    ],
  },
  {
    id: 's4',
    competency: '10.3',
    marks: 5,
    question:
      'Write the HTML needed to produce a table with two columns, a header row reading Subject and Marks, and two data rows. The table must have a visible border.',
    answer: [
      '`<table border="1">`',
      '`  <tr><th>Subject</th><th>Marks</th></tr>`',
      '`  <tr><td>ICT</td><td>78</td></tr>`',
      '`  <tr><td>Maths</td><td>65</td></tr>`',
      '`</table>`',
      'Marks are for: the `border` attribute, `<tr>` for each row, `<th>` for the header cells, `<td>` for the data cells, and correct nesting.',
    ],
  },
  {
    id: 's5',
    competency: '10.3',
    marks: 4,
    question:
      'Explain the difference between `colspan` and `rowspan`, and state what else must change in the markup when either is used.',
    answer: [
      '`colspan="n"` merges **n columns** into a single cell — the cell stretches sideways.',
      '`rowspan="n"` merges **n rows** into a single cell — the cell stretches downwards.',
      'Both are written on a `<td>` or `<th>`, never on `<tr>` or `<table>`.',
      'The cells that the span covers must be **deleted from the markup**: n − 1 cells to the right for colspan, and n − 1 cells below for rowspan.',
    ],
  },
  {
    id: 's6',
    competency: '10.4',
    marks: 4,
    question:
      'Explain the difference between an absolute path and a relative path, and state which should be used when linking pages within the same website. Give a reason.',
    answer: [
      'An **absolute path** shows the complete directory path starting from the root — for example `C:\\mysite\\images\\logo.png` or `/home/user/report.txt`.',
      'A **relative path** shows the location with respect to the current folder — for example `images/logo.png` or `../index.html`.',
      'For pages within the same site, use a **relative path**.',
      'Reason: an absolute path is only valid on the machine that has those folders, so the links **break as soon as the site is uploaded** to a web server.',
    ],
  },
  {
    id: 's7',
    competency: '10.5',
    marks: 6,
    question:
      'Describe the three ways CSS can be inserted into an HTML page, and state the order of priority when more than one rule applies to the same element.',
    answer: [
      '**Inline** — the `style` attribute on a single element. Affects that element only; discouraged for maintainability.',
      '**Internal (embedded)** — a `<style>` tag inside the `<head>`. Affects that one page.',
      '**External** — a separate `.css` file linked with `<link rel="stylesheet" type="text/css" href="…">`. Affects every page that links it.',
      'Priority: **inline** is highest, then **internal and external which are equal** — the one declared last in the document wins — and **browser default styles** are lowest.',
      '`!important` overrides all of them, regardless of origin or specificity.',
    ],
  },
  {
    id: 's8',
    competency: '10.5',
    marks: 5,
    question:
      'An element has `width: 200px; padding: 15px; border: 5px solid black; margin: 10px;`. Calculate the total horizontal space it occupies, showing your working. Name the four areas of the box model.',
    answer: [
      'Content **200** + padding **15 × 2 = 30** + border **5 × 2 = 10** + margin **10 × 2 = 20**.',
      'Total = **260 px**.',
      'The four areas, innermost outwards: **content**, **padding**, **border**, **margin**.',
      'Padding is inside the border and carries the background; margin is outside the border and is transparent.',
    ],
  },
  {
    id: 's9',
    competency: '10.7',
    marks: 6,
    question:
      'Compare the GET and POST methods of submitting form data, giving three differences, and state which superglobal collects each.',
    answer: [
      '**Data location** — GET appends data to the **URL** as a query string; POST sends it in the **request body**.',
      '**Visibility** — GET data is visible in the URL, browser history and server logs; POST data is not.',
      '**Size** — GET is limited by URL length (about 2000 characters); POST has no practical limit and supports file upload.',
      'GET data is collected with **`$_GET`**; POST data with **`$_POST`**.',
      'GET is for **retrieving** data; POST is for **sending or changing** it.',
    ],
  },
  {
    id: 's10',
    competency: '10.7',
    marks: 8,
    question:
      'Write a PHP script that connects to a MySQL database named `school` on localhost as user `root` with no password, retrieves all rows from a table named `students`, and displays the name of each student. Include error handling.',
    answer: [
      '`$conn = new mysqli("localhost", "root", "", "school");`',
      '`if ($conn->connect_error) { die("Connection failed: " . $conn->connect_error); }`',
      '`$result = $conn->query("SELECT * FROM students");`',
      '`if ($result->num_rows > 0) {`',
      '`    while ($row = $result->fetch_assoc()) { echo $row["name"] . "<br>"; }`',
      '`} else { echo "0 results"; }`',
      '`$conn->close();`',
      'Marks are for: the four connection credentials, the **`connect_error`** check (not `if (!$conn)`), the SELECT query, the `num_rows` check, the `while` + `fetch_assoc` loop, and closing the connection.',
    ],
  },
  {
    id: 's11',
    competency: '10.7',
    marks: 5,
    question:
      'Explain why form data should be sanitised before being used in an SQL query, and name the PHP function used for this. What kind of attack does it prevent?',
    answer: [
      'User input may contain **special characters or malicious input** that changes the meaning of the SQL statement.',
      'Sanitising ensures the input is treated as **literal data rather than executable code**.',
      'The function is **`mysqli_real_escape_string($conn, $value)`**, which escapes special characters in the string.',
      'It prevents **SQL injection**, where an attacker submits SQL fragments that the database then executes.',
      'Even ordinary data needs it — an apostrophe in a surname such as O’Brien would otherwise break the query.',
    ],
  },
  {
    id: 's12',
    competency: '10.8',
    marks: 6,
    question:
      'A school website is slow to load. Suggest three possible causes and a remedy for each.',
    answer: [
      '**Large, unoptimised images** increase the website file size → compress images before uploading them.',
      '**Too many HTTP requests** from many separate scripts, stylesheets and icons → combine or remove unnecessary files.',
      '**Poor hosting quality** — a shared server with low CPU and RAM → upgrade to VPS or a better plan.',
      '**Server location** far from users increases latency → choose a server geographically closer to the audience.',
      '**No caching**, so everything reloads on every visit → enable caching.',
      'A full answer names causes from more than one family: the **server**, the **site** and the **connection**.',
    ],
  },
  {
    id: 's13',
    competency: '10.1',
    marks: 4,
    question:
      'Consider the URL `https://www.vidya.lk/results/term1.html`. Name its three parts, and state what the letter **s** in the first part tells you.',
    answer: [
      '**Protocol:** `https`.',
      '**Domain name:** `www.vidya.lk`.',
      '**Path:** `/results/term1.html`.',
      'The **s** means *secure*: the data is encrypted while it travels between the browser and the server.',
    ],
  },
  {
    id: 's14',
    competency: '10.2',
    marks: 6,
    question:
      'A veterinary clinic wants a website where pet owners can book visits. Identify two audiences in order of priority, and state four user requirements, each under a different heading.',
    answer: [
      'Audiences: **1. existing pet owners** who want to book; **2. new pet owners** looking for a clinic.',
      '**Content:** opening hours, services, prices and an emergency number.',
      '**Layout and navigation:** a *Book a visit* link on every page.',
      '**Usability:** readable on a phone, in Sinhala, Tamil and English.',
      '**Security:** owners’ names, addresses and phone numbers must be protected.',
      '**Loading times** and **legal** requirements also earn marks if they fit the clinic.',
    ],
  },
  {
    id: 's15',
    competency: '10.3',
    marks: 6,
    question:
      'Write HTML to produce this table with a visible border. *Term 1* covers the two columns below it, and *Subject* covers two rows.',
    code: {
      lang: 'text',
      text: `Subject   Term 1   Term 1
Subject   Theory   Practical
ICT       72       81`,
    },
    answer: [
      '`<table border="1">` with three `<tr>` rows.',
      '*Subject* uses `rowspan="2"`, so the second row has **only two** cells.',
      '*Term 1* uses `colspan="2"`, so the first row also has **only two** cells.',
      'Header cells use `<th>` and data cells use `<td>`.',
    ],
    answerCode: {
      lang: 'html',
      text: `<table border="1">
  <tr>
    <th rowspan="2">Subject</th>
    <th colspan="2">Term 1</th>
  </tr>
  <tr>
    <th>Theory</th>
    <th>Practical</th>
  </tr>
  <tr>
    <td>ICT</td>
    <td>72</td>
    <td>81</td>
  </tr>
</table>`,
    },
  },
  {
    id: 's16',
    competency: '10.3',
    marks: 5,
    question:
      'Write HTML to display the following: a numbered list that starts at **C** and has three items, *Input*, *Process* and *Output*. *Process* contains a bulleted list with *Add* and *Compare*.',
    answer: [
      'Letters come from `type="A"`, and C is the third letter, so `start="3"`.',
      'The inner `<ul>` sits **inside** the *Process* `<li>`, before that `</li>`.',
      'Every tag is closed in the correct order.',
    ],
    answerCode: {
      lang: 'html',
      text: `<ol type="A" start="3">
  <li>Input</li>
  <li>Process
    <ul>
      <li>Add</li>
      <li>Compare</li>
    </ul>
  </li>
  <li>Output</li>
</ol>`,
    },
  },
  {
    id: 's17',
    competency: '10.4',
    marks: 4,
    question:
      'A site has `index.html` in its main folder, `about.html` in the folder `pages`, and `logo.png` in the folder `images`. Write (a) the tag that shows the logo in `about.html`, and (b) the link from `about.html` back to `index.html`.',
    answer: [
      '`about.html` is inside `pages`, so both paths first go **up one level** with `../`.',
      'The image needs `src` and should have `alt` text.',
      'The link needs `href` and words to click.',
    ],
    answerCode: {
      lang: 'html',
      text: `<img src="../images/logo.png" alt="School logo">

<a href="../index.html">Home</a>`,
    },
  },
  {
    id: 's18',
    competency: '10.5',
    marks: 6,
    question:
      'Write CSS for these requirements: every paragraph is 16 pixels in Verdana; elements of the class `alert` have white text on a red background; links have no underline until the mouse is over them.',
    answer: [
      'An **element** selector for paragraphs, with a fallback font.',
      'A **class** selector beginning with a dot.',
      '`text-decoration: none` on the link, and `underline` on `a:hover`.',
      'Colons, semicolons and curly brackets are marked too, so check each line.',
    ],
    answerCode: {
      lang: 'css',
      text: `p {
  font-family: Verdana, sans-serif;
  font-size: 16px;
}

.alert {
  color: white;
  background-color: red;
}

a {
  text-decoration: none;
}

a:hover {
  text-decoration: underline;
}`,
    },
  },
  {
    id: 's19',
    competency: '10.6',
    marks: 4,
    question:
      'A small travel agency has no technical staff and wants to update its tour prices every week. Recommend a category of web authoring tool, giving two reasons and one limitation.',
    answer: [
      'A **content management system**, for example WordPress.',
      'Staff can update content **without knowing HTML**.',
      'Templates make it **quick** to set up, with a consistent design.',
      'Limitation: **less control** over the design and code; or it needs regular software updates to stay secure.',
    ],
  },
  {
    id: 's20',
    competency: '10.7',
    marks: 4,
    question: 'Write down the exact output of this script, and explain how you found it.',
    code: {
      lang: 'php',
      text: `<?php
$total = 0;
for ($i = 1; $i <= 10; $i++) {
    if ($i % 3 == 0) {
        continue;
    }
    if ($i > 7) {
        break;
    }
    $total += $i;
}
echo $total;
?>`,
    },
    answer: [
      'The output is **19**.',
      '`continue` skips the multiples of 3, so 3 and 6 are not added.',
      '`break` ends the loop when `$i` reaches 8.',
      'The values added are 1 + 2 + 4 + 5 + 7 = **19**.',
    ],
  },
  {
    id: 's21',
    competency: '10.7',
    marks: 6,
    question:
      'Write a PHP function `ticketPrice` that takes an age and returns the price: free under 5, Rs. 200 from 5 to 15, Rs. 500 from 16 to 59, and Rs. 250 from 60. Show how to print the price for a person aged 67.',
    answer: [
      'The function has **one parameter** and uses `return`, not `echo`.',
      'The conditions are in order, so each one needs to check only its upper limit.',
      'The call passes 67 and prints what comes back, which is **250**.',
    ],
    answerCode: {
      lang: 'php',
      text: `<?php
function ticketPrice($age) {
    if ($age < 5) {
        return 0;
    } elseif ($age <= 15) {
        return 200;
    } elseif ($age <= 59) {
        return 500;
    } else {
        return 250;
    }
}

echo "Rs. " . ticketPrice(67);
?>`,
    },
  },
  {
    id: 's22',
    competency: '10.7',
    marks: 6,
    question:
      'The table `member(mem_no, name, town, fee)` stores the members of a sports club. Write SQL to (a) list the names of the members from Matara in alphabetical order, (b) count the members in each town, (c) change the fee of member 12 to 1500.',
    answer: [
      '(a) `WHERE` chooses the rows and `ORDER BY` sorts them.',
      '(b) `COUNT(*)` with `GROUP BY` gives one row for each town.',
      '(c) `UPDATE` needs a `WHERE`, or **every** member’s fee is changed.',
      'Text values are in single quotes; numbers are not.',
    ],
    answerCode: {
      lang: 'sql',
      text: `SELECT name FROM member
WHERE town = 'Matara'
ORDER BY name;

SELECT town, COUNT(*) FROM member
GROUP BY town;

UPDATE member
SET fee = 1500
WHERE mem_no = 12;`,
    },
  },
  {
    id: 's23',
    competency: '10.7',
    marks: 7,
    question:
      'An HTML form sends a field called `mark` by POST to `check.php`. Write (a) the form and (b) `check.php`, which displays *Pass* for 35 or more, *Fail* for less, and *Please enter a mark* if the field was left empty.',
    answer: [
      'The form has `action="check.php"`, `method="post"`, an input with **`name="mark"`** and a submit button.',
      'PHP reads `$_POST[\'mark\']`, because the method is post.',
      'The empty case is tested **first**.',
    ],
    answerCode: {
      lang: 'php',
      text: `<!-- (a) the form -->
<form action="check.php" method="post">
  <label for="m">Mark:</label>
  <input type="number" name="mark" id="m">
  <input type="submit" value="Check">
</form>

<?php
// (b) check.php
$mark = $_POST['mark'];

if ($mark === "") {
    echo "Please enter a mark";
} elseif ($mark >= 35) {
    echo "Pass";
} else {
    echo "Fail";
}
?>`,
    },
  },
  {
    id: 's24',
    competency: '10.8',
    marks: 5,
    question:
      'A student has finished a PHP and MySQL website on their own computer. List, in order, five steps needed to make it available on the Internet.',
    answer: [
      '**Test** every page, link and form locally.',
      '**Register a domain name.**',
      '**Buy a hosting plan** that supports PHP and MySQL.',
      '**Upload** the files to `public_html` and **import the database**.',
      '**Update the connection details** in the PHP files, then test the live site.',
    ],
  },
]
