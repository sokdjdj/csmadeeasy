// Study notes — Chapter 7: File Input and Output, week 7
export const week7 = {
  id: 'week7',
  week: 7,
  title: 'File Input & Output',
  subtitle: 'Permanent storage: text files vs binary files, streams for reading and writing, the File class, and checking for end-of-file.',
  chapters: [
    {
      id: 'ch7',
      title: 'File Input and Output',
      topics: [
        // ---------- concepts & text writing ----------
        {
          id: 'ch7-concepts',
          title: 'Files, Streams & Writing Text Files',
          goal: 'Distinguish text from binary files, understand streams, and write a text file with PrintWriter.',
          blocks: [
            { t: 'p', text: 'Files provide **permanent storage** for large amounts of data. Java distinguishes two kinds:' },
            { t: 'table', head: ['Type', 'Contents', 'Also called'], rows: [
              ['**Text file**', 'a sequence of characters', 'ASCII files — data encoded with ASCII coding'],
              ['**Binary file**', 'data in binary format', 'a sequence of bytes'],
            ]},
            { t: 'callout', kind: 'key', title: 'The stream idea', text: 'A **stream** is a flow of data. Data flowing **into** the program = input stream. Data flowing **out of** the program = output stream. Reading a file = input stream; writing a file = output stream.' },
            { t: 'h', text: 'Writing a text file — PrintWriter' },
            { t: 'code', caption: 'The standard write pattern', code:
`import java.io.PrintWriter;
import java.io.FileOutputStream;
import java.io.IOException;

try {
    PrintWriter outputStream =
        new PrintWriter(new FileOutputStream("data.txt"));

    // print, println, printf all work here — into the FILE
    outputStream.println("Hello file");
    outputStream.printf("%6.2f", 22/7.0);

    outputStream.close();      // ALWAYS close when done
} catch (IOException e) {
    System.out.println("Problem with file output");
}` },
            { t: 'list', items: [
              'PrintWriter needs FileOutputStream wrapped inside it, and the whole block catches **IOException**',
              'After construction, the familiar `print` / `println` / `printf` write to the file instead of the screen',
              '`close()` flushes everything to disk — skipping it can leave the file empty',
            ]},
            { t: 'h', text: 'Paths and appending' },
            { t: 'code', caption: 'Directories and append mode', code:
`// specific directory (forward slashes work in Java)
new PrintWriter(new FileOutputStream("d:/sample/data.txt"));

// APPEND to the end instead of overwriting — the boolean:
new PrintWriter(new FileOutputStream("d:/sample/data.txt", true));` },
            { t: 'callout', kind: 'warning', title: 'Without true, the file is overwritten', text: 'The default is a fresh file — previous contents vanish. The two-argument constructor with `true` preserves them and adds to the end.' },
            { t: 'quiz', quizId: 'quiz-ch7-concepts', title: 'Pop Quiz — Files & Writing', questions: [
              { type: 'mcq', prompt: 'What is a stream?',
                options: [
                  'A kind of file',
                  'A flow of data — input flows into the program, output flows out',
                  'A loop structure',
                  'A type of exception',
                ],
                answer: 1, explain: 'The stream is the channel: input stream = data flowing in, output stream = data flowing out of the program.' },
              { type: 'mcq', prompt: 'Which classes are needed to write a text file the course way?',
                options: [
                  'Scanner and FileInputStream',
                  'PrintWriter, FileOutputStream and IOException',
                  'BufferedReader and FileReader',
                  'ObjectOutputStream only',
                ],
                answer: 1, explain: 'PrintWriter(new FileOutputStream(...)) inside try/catch IOException — the standard write pattern from the lecture.' },
              { type: 'mcq', prompt: 'What happens if you write to "data.txt" WITHOUT the append flag `true`?',
                options: [
                  'A new line is added',
                  'The existing file contents are overwritten',
                  'A compile error',
                  'The file is renamed',
                ],
                answer: 1, explain: 'Default mode creates a fresh file. Only FileOutputStream(name, true) appends to the end of existing content.' },
              { type: 'truefalse', prompt: 'After writing, calling `outputStream.close()` is optional and has no effect.',
                options: ['True', 'False'],
                answer: 1, explain: 'close() flushes buffered data to disk — omitting it can lose the written content entirely.' },
              { type: 'mcq', prompt: 'A text file stores its data as…',
                options: ['bytes in binary format', 'a sequence of characters', 'compressed archives', 'objects'],
                answer: 1, explain: 'Text files are character sequences (ASCII encoding); binary files store raw bytes.' },
            ]},
          ],
        },
        // ---------- text reading ----------
        {
          id: 'ch7-reading',
          title: 'Reading Text Files & the File Class',
          goal: 'Read with Scanner or BufferedReader, detect end-of-file, and inspect file properties with the File class.',
          blocks: [
            { t: 'h', text: 'Scanner — the familiar way' },
            { t: 'code', caption: 'Reading text with Scanner', code:
`import java.util.Scanner;
import java.io.FileInputStream;
import java.io.FileNotFoundException;

try {
    Scanner inputStream =
        new Scanner(new FileInputStream("data.txt"));

    String s = inputStream.nextLine();   // nextInt, nextDouble, nextLine…
    while (inputStream.hasNextLine()) {
        String line = inputStream.nextLine();
    }
    inputStream.close();
} catch (FileNotFoundException e) {
    System.out.println("File was not found");
}` },
            { t: 'callout', kind: 'key', title: 'End-of-file test', text: 'The loop condition `inputStream.hasNextLine()` is true while more lines remain — it ends the loop exactly at end-of-file. Read **inside** the loop.' },
            { t: 'h', text: 'BufferedReader — the alternative' },
            { t: 'code', caption: 'Reading text with BufferedReader', code:
`import java.io.BufferedReader;
import java.io.FileReader;
import java.io.IOException;

try {
    BufferedReader inputStream =
        new BufferedReader(new FileReader("data.txt"));

    String input = inputStream.readLine();
    while ((input = inputStream.readLine()) != null) {
        // readLine returns null at end-of-file
    }
    inputStream.close();
} catch (FileNotFoundException e) {
    System.out.println("File was not found");
} catch (IOException e) {
    System.out.println("Error reading from file");
}` },
            { t: 'table', head: ['', 'Scanner + FileInputStream', 'BufferedReader + FileReader'], rows: [
              ['Read methods', '`nextInt`, `nextDouble`, `nextLine`, …', '`read`, `readLine`'],
              ['End-of-file test', '`hasNextLine()`', '`readLine() != null`'],
              ['Exception', 'FileNotFoundException', 'FileNotFoundException + IOException'],
            ]},
            { t: 'h', text: 'The File class — file properties' },
            { t: 'code', caption: 'Inspecting files', code:
`import java.io.File;

File fileObject = new File("data.txt");
if (fileObject.exists()) {
    System.out.println("The file already exists");
    fileObject.renameTo(new File("data1.txt"));
}
if (fileObject.canRead())
    System.out.println("The file is readable");
if (fileObject.canWrite())
    System.out.println("The file is writable");` },
            { t: 'quiz', quizId: 'quiz-ch7-reading', title: 'Pop Quiz — Reading Text Files', questions: [
              { type: 'mcq', prompt: 'Which loop condition safely reads a text file to its end with a Scanner?',
                options: ['`while (true)`', '`while (inputStream.hasNextLine())`', '`while (!inputStream.eof())`', '`while (line != "")`'],
                answer: 1, explain: 'hasNextLine() reports whether another line exists — the standard end-of-file test for Scanner. (Java has no eof() method.)' },
              { type: 'mcq', prompt: 'What does BufferedReader.readLine() return at end-of-file?',
                options: ['An empty string', 'null', '-1', 'It throws EOFException'],
                answer: 1, explain: 'null signals no more lines — hence the loop `while ((input = br.readLine()) != null)`. (EOFException belongs to binary reading.)' },
              { type: 'mcq', prompt: 'What exception does opening a non-existent file for READING raise?',
                options: ['IOException', 'FileNotFoundException', 'EOFException', 'NoSuchFileException only'],
                answer: 1, explain: 'The lecture\'s catch clause for reading is FileNotFoundException — a subclass of IOException.' },
              { type: 'mcq', prompt: 'Which File class method checks that a file exists?',
                options: ['`exists()`', '`isFile()`', '`canRead()`', '`find()`'],
                answer: 0, explain: 'exists() returns true if the named file is present; canRead/canWrite test permissions, and renameTo renames.' },
              { type: 'error', prompt: 'Why does this loop behave badly?',
                code: 'Scanner in = new Scanner(new FileInputStream("a.txt"));\nwhile (in.hasNextLine()) {\n    // process data\n    // no read statement\n}',
                options: [
                  'hasNextLine never advances, so the loop never reads — infinite loop',
                  'hasNextLine throws at end of file',
                  'Scanner cannot read files',
                  'Nothing is wrong',
                ],
                answer: 0, explain: 'hasNextLine only ASKS if a line exists; without a nextLine() call inside the body, the answer never changes — the same "infinite sentinel loop" bug in file form.' },
            ]},
          ],
        },
        // ---------- binary ----------
        {
          id: 'ch7-binary',
          title: 'Binary Files: ObjectOutputStream & ObjectInputStream',
          goal: 'Write and read binary data with writeInt/writeDouble/readInt, and detect end-of-file with EOFException.',
          blocks: [
            { t: 'p', text: 'Binary files store raw bytes rather than characters. The stream classes are **ObjectOutputStream** (write) and **ObjectInputStream** (read — reads files written by ObjectOutputStream).' },
            { t: 'code', caption: 'Writing binary data', code:
`import java.io.ObjectOutputStream;
import java.io.FileOutputStream;
import java.io.IOException;

try {
    ObjectOutputStream outputStream =
        new ObjectOutputStream(new FileOutputStream("data.dat"));

    outputStream.writeInt(42);
    outputStream.writeDouble(3.14);
    outputStream.writeBoolean(true);
    outputStream.writeChar('A');
    outputStream.writeUTF("hello");   // writeUTF is for Strings

    outputStream.close();
} catch (IOException e) {
    System.out.println("Problem with file output.");
}` },
            { t: 'code', caption: 'Reading it back — and the EOF pattern', code:
`import java.io.ObjectInputStream;
import java.io.FileInputStream;
import java.io.EOFException;

try {
    ObjectInputStream inputStream =
        new ObjectInputStream(new FileInputStream("data.dat"));

    int number = inputStream.readInt();
    double d = inputStream.readDouble();

    inputStream.close();
} catch (FileNotFoundException e) {
    System.out.println("File was not found");
} catch (IOException e) {
    System.out.println("Problem with file input.");
}` },
            { t: 'callout', kind: 'key', title: 'The EOFException idiom', text: 'Binary streams have **no hasNext method**. The course pattern reads until the stream runs dry — and treats EOFException as the normal exit:' },
            { t: 'code', caption: 'Reading until end-of-file', code:
`try {
    while (true) {
        number = inputStream.readInt();
    }
} catch (EOFException e) { }    // expected: end of file reached` },
            { t: 'callout', kind: 'warning', title: 'Match the pairs', text: 'Every writeInt must be answered by a readInt in the **same order and type** — the binary file is just a byte stream with no labels. writeUTF writes Strings; readUTF reads them back.' },
            { t: 'quiz', quizId: 'quiz-ch7-binary', title: 'Pop Quiz — Binary Files', questions: [
              { type: 'mcq', prompt: 'Which method writes a String to a binary file?',
                options: ['`writeString`', '`writeUTF`', '`writeText`', '`println`'],
                answer: 1, explain: 'ObjectOutputStream has writeInt/writeDouble/writeChar/writeBoolean for primitives — and writeUTF for String objects.' },
              { type: 'mcq', prompt: 'How is end-of-file detected when reading a binary file?',
                options: [
                  'hasNextLine() returns false',
                  'readInt() returns null',
                  'An EOFException is thrown — and caught as the normal exit',
                  'The stream closes itself automatically',
                ],
                answer: 2, explain: 'Binary streams have no look-ahead method, so the pattern is `while(true){ read } catch (EOFException) {}` — the exception IS the end-of-file signal.' },
              { type: 'mcq', prompt: 'Which stream class reads a file written by ObjectOutputStream?',
                options: ['Scanner', 'BufferedReader', 'ObjectInputStream', 'PrintWriter'],
                answer: 2, explain: 'ObjectInputStream is the reading counterpart — its readInt/readDouble/readUTF decode what ObjectOutputStream wrote.' },
              { type: 'output', prompt: 'A file was written with writeInt(5) then writeDouble(2.5). What does `readDouble()` as the FIRST read call return?',
                options: ['2.5', 'garbage — the calls are out of order', '5.0', 'It throws EOFException'],
                answer: 1, explain: 'Binary files are unlabeled byte streams: readDouble would interpret the 4 int bytes as (part of) a double — meaningless garbage. Reads must mirror writes exactly.' },
              { type: 'truefalse', prompt: 'Text-file methods like nextLine() work on ObjectInputStream.',
                options: ['True', 'False'],
                answer: 1, explain: 'ObjectInputStream speaks readInt/readUTF — the Scanner-style methods belong to the text-reading classes.' },
            ]},
          ],
        },
      ],
    },
  ],
};
