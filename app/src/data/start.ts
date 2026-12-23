import type { Block } from '../types/content'

/* The page for somebody who has never written a line of code. It uses the
   same blocks as a lesson but sits outside the course: no quiz, no challenge,
   nothing to mark as finished. */
export const startBlocks: Block[] = [
  {
    b: 'plain',
    text: 'You need no experience and nothing to install. If you can open this page and type, you can do this course. Every new word is explained when it first appears.',
    like: 'learning to ride a bicycle. Reading about it does not help much. You learn by getting on, wobbling, and trying again. Here nothing can break, so wobble as much as you like.',
  },

  { b: 'h2', text: 'What you are going to build' },
  {
    b: 'p',
    text: 'There are four languages in this course. Each does **one** job, and you learn them one at a time.',
  },
  {
    b: 'table',
    firstColHead: true,
    head: ['Language', 'Its job', 'In a house, it is…'],
    rows: [
      ['HTML', 'Says what is on the page: headings, text, pictures', 'The walls and rooms'],
      ['CSS', 'Says how it looks: colours, sizes, spacing', 'The paint and curtains'],
      ['PHP', 'Makes pages that change for each visitor', 'The electricity that makes things work'],
      ['SQL', 'Stores information and finds it again', 'The cupboards where everything is kept'],
    ],
  },

  { b: 'h2', text: 'Try it now' },
  {
    b: 'p',
    text: 'The first box is **code**. The second box is the **page** it makes. Change the word *World* to your own name and watch the page.',
  },
  {
    b: 'lab',
    spec: {
      lab: 'html',
      title: 'Your first change',
      height: 210,
      html: `<h1>Hello World</h1>
<p>I am learning web development.</p>`,
      note: 'That was coding. If you delete something by accident, press **Reset** and it all comes back. You cannot damage anything here.',
    },
  },

  { b: 'h2', text: 'Files, folders and extensions' },
  {
    b: 'p',
    text: 'A website is a **folder with files in it**. You need three ideas, and you may already know them.',
  },
  {
    b: 'dl',
    items: [
      { term: 'File', desc: 'One saved thing: a photo, a song, a web page.' },
      { term: 'Folder', desc: 'A place to keep files together. A folder can hold other folders.' },
      {
        term: 'Extension',
        desc: 'The letters after the last dot in a file’s name. They say what kind of file it is: `photo.jpg` is a picture, `index.html` is a web page, `style.css` is a stylesheet and `login.php` is a PHP script.',
      },
    ],
  },
  {
    b: 'note',
    tone: 'tip',
    title: 'Can’t see the extensions on Windows?',
    text: 'Windows hides them at first. Open any folder, choose **View**, then **Show**, and tick **File name extensions**. On Windows 10 the tick box is in the **View** tab itself. Do this once; it prevents many confusing mistakes.',
  },
  {
    b: 'note',
    tone: 'tip',
    title: 'Naming files',
    text: 'Use small letters, no spaces, and a hyphen between words: `about-us.html`, not `About Us.html`. A web server may treat `Photo.jpg` and `photo.jpg` as two different files.',
  },

  { b: 'h2', text: 'Finding the strange keys' },
  {
    b: 'p',
    text: 'Code uses marks you hardly ever type elsewhere. These are the places on an ordinary English (US) keyboard. **Shift** means hold that key down while you press the other one.',
  },
  {
    b: 'table',
    head: ['Mark', 'Its name', 'How to type it', 'Where you will use it'],
    rows: [
      ['`<`  `>`', 'Angle brackets', 'Shift + comma, Shift + full stop', 'Every HTML tag'],
      ['`/`', 'Slash', 'The key beside the right Shift', 'Closing tags: `</p>`'],
      ['`"`', 'Double quote', 'Shift + the key left of Enter', 'Values: `width="200"`'],
      ['`=`', 'Equals', 'Two keys right of 0', 'Between a name and its value'],
      ['`{`  `}`', 'Curly brackets', 'Shift + the two keys right of P', 'CSS and PHP'],
      ['`:`  `;`', 'Colon, semicolon', 'The key right of L, with and without Shift', 'CSS and PHP'],
      ['`#`', 'Hash', 'Shift + 3', 'Colours and ids'],
      ['`$`', 'Dollar', 'Shift + 4', 'Every PHP variable'],
      ['`&`', 'Ampersand', 'Shift + 7', 'Special characters: `&lt;`'],
      ['`_`', 'Underscore', 'Shift + the key right of 0', 'Names: `$first_name`'],
    ],
  },
  {
    b: 'note',
    tone: 'tip',
    title: 'Using a phone?',
    text: 'Press **?123** on the keyboard to reach the marks, then `=\\<` for the rest. Turn off smart quotes and auto-correct if you can, because they quietly change your code. A phone is fine for reading and quizzes; use a computer for the longer challenges when you have the chance.',
  },

  { b: 'h2', text: 'How a lesson works' },
  {
    b: 'steps',
    items: [
      {
        title: 'In plain words',
        text: 'Each lesson opens with the whole idea in a few simple sentences and a comparison from daily life. If you understand only this part, you have already understood the most important thing.',
      },
      {
        title: 'New words',
        text: 'The words you will meet, each with a short meaning. Come back to this box whenever you are lost. All of them are also in the [Glossary](#/reference).',
      },
      {
        title: 'Reading, with labs in between',
        text: 'A **lab** is code that you can change. Always change *something*: a word, a number, a colour. In a PHP or SQL lab, press **Run** to see the result. The first run can take a little while, because PHP itself is being loaded.',
      },
      {
        title: 'Your turn, on paper first',
        text: 'Short questions, from easy to exam level. Write your answer **before** you open ours. In the exam you will have only a pen.',
      },
      {
        title: 'Challenge',
        text: 'A small task that checks itself. Press **Check my work** as often as you like. It tells you which part is still missing, and there are hints.',
      },
      {
        title: 'Quiz and summary',
        text: 'A few questions to see what stayed in your head, then the lesson in a few lines for revision.',
      },
    ],
  },

  { b: 'h2', text: 'What the coloured boxes mean' },
  {
    b: 'note',
    tone: 'exam',
    title: 'Exam box',
    text: 'Something that is often asked, or a common way of losing marks. Read these again in the last week.',
  },
  {
    b: 'note',
    tone: 'tip',
    title: 'Tip box',
    text: 'An easier way to remember something or do it.',
  },
  {
    b: 'note',
    tone: 'warn',
    title: 'Warning box',
    text: 'A mistake that can cost you an hour, or your data.',
  },
  {
    b: 'note',
    tone: 'beyond',
    title: 'Extra box',
    text: 'Useful in real life but **not in the syllabus**, so it will not be examined. Skip these whenever you like.',
  },

  { b: 'h2', text: 'When something goes wrong' },
  {
    b: 'p',
    text: 'It will, every day. It happens to professionals too. An error message is not telling you off; it is telling you **where to look**.',
  },
  {
    b: 'steps',
    items: [
      { title: 'Read the message', text: 'Look for a **line number**. The mistake is on that line or on the one just above it.' },
      {
        title: 'Check the four usual suspects',
        text: 'A closing tag without its `/`. A missing quotation mark. A missing `;`. A word spelled in two different ways.',
      },
      { title: 'Undo your last change', text: 'It worked a minute ago. What did you change since then? This is why you should change one thing at a time.' },
      { title: 'Compare with the example', text: 'Put your code and the working example side by side and compare them letter by letter.' },
      { title: 'Explain it aloud', text: 'Say what each line does, to a friend or to an empty chair. You will often hear the mistake as you say it.' },
    ],
  },

  { b: 'h2', text: 'Making a page on your own computer' },
  {
    b: 'p',
    text: 'You do not need this to follow the course, but do it once anyway. It feels good, and it shows you what a web page really is: an ordinary file.',
  },
  {
    b: 'steps',
    items: [
      { title: 'Make a folder', text: 'On your desktop, make a new folder called `mysite`.' },
      { title: 'Open Notepad', text: 'Press the Windows key, type *notepad* and press Enter. On a Mac open **TextEdit** and choose **Format**, then **Make Plain Text**.' },
      {
        title: 'Type this',
        text: 'Type it rather than copying it. Your fingers have to learn where the keys are.',
        code: `<!DOCTYPE html>
<html>
<head>
  <title>My first page</title>
</head>
<body>
  <h1>Hello from my computer</h1>
</body>
</html>`,
        lang: 'html',
      },
      {
        title: 'Save it as index.html',
        text: 'Choose **Save As** and open the `mysite` folder. Set **Save as type** to **All files**, type `index.html` as the name, and save.',
      },
      { title: 'Open it', text: 'Double-click the file. Your browser opens and shows the page.' },
      {
        title: 'Change it',
        text: 'Change some words in Notepad and press **Ctrl + S** to save. Go to the browser and press **F5** to load the page again. *Edit, save, refresh*: that is how every website in the world was made.',
      },
    ],
  },

  { b: 'h2', text: 'How to plan your time' },
  {
    b: 'table',
    head: ['If you are…', 'Do this'],
    rows: [
      ['**Completely new**', 'Go in order, one lesson a day. Do not skip Modules 3 and 5, because everything later depends on them'],
      ['**Following classes at school**', 'Do the lesson the evening *after* your teacher covers it. Do every challenge'],
      ['**Revising for the exam**', 'Take the quizzes first. Study only the lessons where you lost marks, then use [Exam practice](#/practice)'],
      ['**Lost in PHP**', 'Go back to *Variables*, then *if*, then *Loops*. Trace each example on paper before you go on'],
    ],
  },
  {
    b: 'note',
    tone: 'warn',
    title: 'Your progress is kept in this browser only',
    text: 'There is no account. If you use another device or clear your browsing data, your ticks are gone. You can save a copy from the [Progress](#/progress) page and load it again somewhere else.',
  },
]
