window.ComputingLessons = [
  {
    "id": "cf-01",
    "title": "What a computer does",
    "goal": "Follow one action from input to output",
    "intro": "Press a key in a calculator. The keyboard supplies input, a program tells the processor what to do, memory holds the working numbers and a display shows the result. A file on storage can keep that result after power is turned off. Each part has a distinct job.",
    "example": "price = 4\nquantity = 3\ntotal = price * quantity\nprint(total)",
    "trace": "Read the first two lines as labels on boxes. The star means multiplication. The third line computes 12 and gives it the name total. The last sends it to the screen. Change quantity to 5 before running again.",
    "practice": {
      "prompt": "A checkout receives 7 items at 3 each. What number should appear on screen?",
      "result": 21,
      "solution": "Multiply the item count by the unit price. Seven groups of three give 21."
    },
    "task": "Return the total for identical items. Use * to multiply.",
    "starter": "def bill(price, count):\n    pass",
    "hint": "Return a product. Python uses * for multiplication.",
    "answer": "def bill(price, count):\n    return price * count",
    "tests": "bill(4,3) == 12\nbill(9,0) == 0\nbill(3,7) == 21",
    "question": "Which part keeps a saved receipt after shutdown?",
    "options": [
      "Storage",
      "CPU register",
      "Ordinary RAM"
    ],
    "why": "A saved file can outlast a session. The processor and RAM hold working state during it.",
    "stretch": "Draw the same four stages for taking a photo. Identify what would disappear if the device stopped before saving."
  },
  {
    "id": "cf-02",
    "title": "Bits and choices",
    "goal": "Count patterns of on and off switches",
    "lab": "bits",
    "intro": "A bit is a choice between 0 and 1. Add a second bit and every old pattern gains two endings. That doubles the number of possible messages. A byte contains eight bits. A pattern only acquires meaning when the sender and receiver agree on an interpretation.",
    "example": "for n in range(5):\n    print(n, 2 ** n)",
    "trace": "The double star means raise to a power. Starting with one empty pattern, the counts are 1, 2, 4, 8 and 16. Try listing 00, 01, 10 and 11 before moving to three bits.",
    "practice": {
      "prompt": "How many distinct codes fit in five bits?",
      "result": 32,
      "solution": "Start at 1 and double five times. The last code is numbered 31 because counting begins at zero."
    },
    "task": "Return the number of patterns for n nonnegative bits.",
    "starter": "def patterns(n):\n    pass",
    "hint": "The double star raises a base to a power. Zero bits still encode the empty pattern.",
    "answer": "def patterns(n):\n    return 2 ** n",
    "tests": "patterns(0) == 1\npatterns(3) == 8\npatterns(8) == 256",
    "question": "How many bits are needed for nine buttons with distinct labels?",
    "options": [
      "4",
      "3",
      "9"
    ],
    "why": "Three bits give eight labels. Four bits give sixteen.",
    "stretch": "Design a three-bit traffic light code. Reserve a pattern for failure and count the unused ones."
  },
  {
    "id": "cf-03",
    "title": "Binary place value",
    "goal": "Read and write an unsigned byte",
    "lab": "bits",
    "intro": "Decimal columns represent ones, tens and hundreds. Binary columns represent ones, twos, fours and so on. Read from the right, doubling each weight. A one includes its weight and a zero skips it. Leading zeros keep a fixed width without changing the value.",
    "example": "digits = \"10110\"\ntotal = 0\nfor bit in digits:\n    total = 2 * total + int(bit)\n    print(total)",
    "trace": "Reading from the left shifts the old total up one binary place. The running totals are 1, 2, 5, 11 and 22. Check from the right by adding 16 + 4 + 2.",
    "practice": {
      "prompt": "What is 110101 in decimal?",
      "result": 53,
      "solution": "The active positions carry 32, 16, 4 and 1. Add them to get 53."
    },
    "task": "Decode a nonempty binary string without int(text, 2).",
    "starter": "def decode(text):\n    pass",
    "hint": "Start at zero. For each character, double the accumulated value and add int(bit).",
    "answer": "def decode(text):\n    value = 0\n    for bit in text:\n        value = 2 * value + int(bit)\n    return value",
    "tests": "decode(\"000\") == 0\ndecode(\"1011\") == 11\ndecode(\"11111111\") == 255",
    "question": "What happens when you append a zero to the right of unsigned binary digits?",
    "options": [
      "The value doubles",
      "The value increases by one",
      "The value stays fixed"
    ],
    "why": "Every active bit moves to a column worth twice as much.",
    "stretch": "Encode 75 by subtracting the largest power of two that still fits. Decode it to check your work."
  },
  {
    "id": "cf-04",
    "title": "Hexadecimal and color",
    "goal": "Pack two four-bit digits into a byte",
    "lab": "bits",
    "intro": "Four bits have sixteen possible values. Hexadecimal writes each group with one symbol, using A through F for 10 through 15. A two-digit byte has a high digit worth sixteen times its value and a low digit worth its face value.",
    "example": "color = \"2A80FF\"\nfor pos in (0, 2, 4):\n    print(int(color[pos:pos+2], 16))",
    "trace": "The pairs describe red, green and blue intensities. 2A means 2 times 16 plus 10, giving 42. The other channels are 128 and 255. The second argument of int selects the base.",
    "practice": {
      "prompt": "What decimal value does B4 represent?",
      "result": 180,
      "solution": "B is 11. Eleven groups of 16 plus 4 give 180."
    },
    "task": "Combine numeric high and low digits, each in the range 0 to 15.",
    "starter": "def pack(high, low):\n    pass",
    "hint": "Each step of the high digit adds sixteen. The low digit contributes single units.",
    "answer": "def pack(high, low):\n    return high * 16 + low",
    "tests": "pack(0,0) == 0\npack(11,4) == 180\npack(15,15) == 255",
    "question": "How many hexadecimal digits represent 32 bits at fixed width?",
    "options": [
      "8",
      "4",
      "16"
    ],
    "why": "Each digit accounts for four bits.",
    "stretch": "Convert a shade of gray into three equal channel pairs and predict what happens when you raise only red."
  },
  {
    "id": "cf-05",
    "title": "Bytes and capacity",
    "goal": "Distinguish decimal and binary storage units",
    "intro": "Eight bits make one byte. A kilobyte (kB) is 1,000 bytes. A kibibyte (KiB) is 1,024 bytes, or 2 to the tenth power. A mebibyte (MiB) contains 1,024 KiB. Keep the units attached until they cancel.",
    "example": "size = 3 * 1024\nprint(size, \"bytes\")\nprint(size * 8, \"bits\")",
    "trace": "Three KiB becomes 3,072 bytes. Eight bits for each of those bytes gives 24,576 bits. Dividing by eight here would convert in the wrong direction.",
    "practice": {
      "prompt": "How many bits occupy 5 KiB?",
      "result": 40960,
      "solution": "Multiply 5 by 1,024 bytes per KiB and then by 8 bits per byte."
    },
    "task": "Return the number of complete fixed-size records that fit in k KiB. Ignore metadata. The record size is positive.",
    "starter": "def capacity(k, record_bytes):\n    pass",
    "hint": "Convert KiB to bytes first. Floor division // gives the number of complete records.",
    "answer": "def capacity(k, record_bytes):\n    return k * 1024 // record_bytes",
    "tests": "capacity(1,100) == 10\ncapacity(2,512) == 4\ncapacity(0,10) == 0",
    "question": "Which quantity is larger?",
    "options": [
      "1 KiB",
      "1 kB",
      "They are equal"
    ],
    "why": "A KiB has 24 more bytes than a kB.",
    "stretch": "For a 4,000-byte record compute the unused space at the end of a 16 KiB block."
  },
  {
    "id": "cf-06",
    "title": "Text and Unicode",
    "goal": "Measure a message after encoding",
    "intro": "A character can have a numerical code point. UTF-8 turns code points into sequences of bytes. Some characters need more bytes than others, and a single visible symbol may combine several code points. File limits often count bytes.",
    "example": "for text in (\"A\", \"é\", \"猫\", \"🙂\"):\n    data = text.encode(\"utf-8\")\n    print(text, len(text), len(data), data.hex())",
    "trace": "Each example contains one code point. The encoded lengths are 1, 2, 3 and 4 bytes. Hex shows the byte pattern. Change the encoding used to read a file and the same bytes may become unreadable.",
    "practice": {
      "prompt": "A message contains two ASCII letters and three copies of 猫. How many UTF-8 bytes are needed?",
      "result": 11,
      "solution": "Two single-byte letters plus three three-byte characters use 2 + 9 bytes."
    },
    "task": "Return the length of text in UTF-8 bytes.",
    "starter": "def wire_size(text):\n    pass",
    "hint": "Use encode before len so you count bytes rather than characters.",
    "answer": "def wire_size(text):\n    return len(text.encode(\"utf-8\"))",
    "tests": "wire_size(\"\") == 0\nwire_size(\"Hi\") == 2\nwire_size(\"A猫🙂\") == 8",
    "question": "Which operation converts bytes back to text?",
    "options": [
      "Decoding",
      "Encoding",
      "Rounding"
    ],
    "why": "Decoding applies the agreed character encoding to a byte sequence.",
    "stretch": "Compare the lengths of é and an e followed by a combining accent. Explain a difference an editor might hide."
  },
  {
    "id": "cf-07",
    "title": "Files, paths and blocks",
    "goal": "Trace a filename to allocated storage",
    "intro": "A directory maps names to filesystem entries. An absolute path starts at a root, and a relative path starts from a working directory. File contents may be allocated in fixed-size blocks. In this model a partial final block occupies a whole slot. Ignore compression, sparse files and metadata.",
    "example": "from pathlib import PureWindowsPath\np = PureWindowsPath(\"C:/Study\") / \"notes.txt\"\nprint(p.parent, p.name)\nprint(divmod(9000, 4096))",
    "trace": "Two full blocks hold 8,192 bytes. The remainder is 808 bytes, so a third block is required. The directory path describes how to find the file, independently of those physical blocks.",
    "practice": {
      "prompt": "How many 4,096-byte blocks hold an 8,193-byte file?",
      "result": 3,
      "solution": "Two blocks fit exactly 8,192 bytes. Even one extra byte needs a third block."
    },
    "task": "Return allocated bytes for a nonnegative file size and positive block size. Empty files use zero data blocks.",
    "starter": "def allocated(size, block):\n    pass",
    "hint": "For a positive block size, (size + block − 1) // block rounds up. Convert the count back to bytes.",
    "answer": "def allocated(size, block):\n    return ((size + block - 1) // block) * block",
    "tests": "allocated(0,4) == 0\nallocated(8,4) == 8\nallocated(9,4) == 12",
    "question": "What does a relative path depend on?",
    "options": [
      "Working directory",
      "CPU clock",
      "File length"
    ],
    "why": "The same relative name can refer to different files in different directories.",
    "stretch": "Compare one file of 4,096 bytes with 4,096 one-byte files in this model."
  },
  {
    "id": "cf-08",
    "title": "Project · Image size planner",
    "goal": "Estimate memory before loading a photo",
    "intro": "An uncompressed image is a grid of pixels. Each pixel contains channels such as red, green and blue. Multiply width by height to count pixels, then multiply by channels and bits per channel. Here each row starts at a byte boundary. Ignore headers and extra alignment.",
    "example": "w, h, channels = 640, 480, 3\nrow_bits = w * channels * 8\nrow_bytes = (row_bits + 7) // 8\nprint(row_bytes, row_bytes * h)",
    "trace": "A row of 640 RGB pixels uses 1,920 bytes. All 480 rows use 921,600 bytes. A compressed disk file might be much smaller. Divide only after accounting for row padding.",
    "practice": {
      "prompt": "A 13 by 5 monochrome bitmap uses one bit per pixel. How many bytes with byte-aligned rows?",
      "result": 10,
      "solution": "Thirteen bits require two bytes per row. Five rows occupy ten bytes even though there are only 65 meaningful bits."
    },
    "task": "Build a size planner for arbitrary positive dimensions, channel count and bits per channel. Round each row up to bytes, then multiply by height.",
    "starter": "def image_bytes(width, height, channels, bits):\n    pass",
    "hint": "Use a separate variable for row_bits. Pad each row by rounding up before multiplying by height.",
    "answer": "def image_bytes(width, height, channels, bits):\n    row_bits = width * channels * bits\n    row_bytes = (row_bits + 7) // 8\n    return row_bytes * height",
    "tests": "image_bytes(13,5,1,1) == 10\nimage_bytes(640,480,3,8) == 921600\nimage_bytes(1,4,4,16) == 32\nimage_bytes(8,2,1,1) == 2",
    "question": "What happens to raw RGB memory when both dimensions double?",
    "options": [
      "Four times as much",
      "Twice as much",
      "Eight times as much"
    ],
    "why": "Width and height each contribute a factor of two for byte-sized channels.",
    "stretch": "Budget for twenty frames plus a working copy. Compare the result with a 16 MiB limit and propose one change."
  },
  {
    "id": "cf-09",
    "title": "Logic gates",
    "goal": "Combine simple yes or no signals",
    "lab": "gates",
    "intro": "A gate converts input bits to an output bit. AND needs both inputs, OR needs at least one, XOR needs exactly one and NOT flips a single input. A truth table lists every possible input combination so a missing case becomes visible.",
    "example": "for a in (0,1):\n    for b in (0,1):\n        print(a,b,a & b,a ^ b)",
    "trace": "The last two columns show AND and XOR. At 1 and 1 the AND column is 1 but XOR is 0. Combine those two outputs and you have the carry and low bit of a one-bit sum.",
    "practice": {
      "prompt": "For two input bits, how many rows of the truth table make inclusive OR true?",
      "result": 3,
      "solution": "01, 10 and 11 are true. Only 00 is false."
    },
    "task": "Return the sum bit and carry bit as a pair for a half adder.",
    "starter": "def half(a,b):\n    pass",
    "hint": "The low bit is XOR. The high bit is AND. Separate the two return values with a comma.",
    "answer": "def half(a,b):\n    return a ^ b, a & b",
    "tests": "half(0,0) == (0,0)\nhalf(1,0) == (1,0)\nhalf(1,1) == (0,1)",
    "question": "Which gate reports that two bits differ?",
    "options": [
      "XOR",
      "AND",
      "NOT"
    ],
    "why": "The exclusive condition holds for 01 and 10.",
    "stretch": "Build a full adder from two half adders with an extra carry input. Test all eight rows."
  },
  {
    "id": "cf-10",
    "title": "Signed integers",
    "goal": "Interpret two’s complement and wraparound",
    "lab": "bits",
    "intro": "Eight bits have 256 patterns. Two’s complement assigns the upper half to negative numbers by subtracting 256. The leftmost bit therefore has weight −128. Adding one to the largest signed value in a wrapping eight-bit model changes its sign.",
    "example": "for raw in (0,127,128,255):\n    print(raw, raw if raw < 128 else raw-256)",
    "trace": "The boundary moves from 127 to −128. All ones means −1 because adding one wraps to zero. Ordinary Python integers grow as needed, so we model the width explicitly.",
    "practice": {
      "prompt": "What signed value does the unsigned pattern 250 represent in eight-bit two’s complement?",
      "result": -6,
      "solution": "The top bit is set. Subtract 256 from 250 to recover −6."
    },
    "task": "Interpret a valid unsigned pattern of width w as a signed integer.",
    "starter": "def signed(raw,w):\n    pass",
    "hint": "The sign changes at 2**(w-1). Subtract the entire pattern count above that boundary, including the boundary.",
    "answer": "def signed(raw,w):\n    return raw if raw < 2**(w-1) else raw - 2**w",
    "tests": "signed(15,4) == -1\nsigned(8,4) == -8\nsigned(127,8) == 127\nsigned(0,1) == 0",
    "question": "Which eight-bit signed value is impossible?",
    "options": [
      "128",
      "127",
      "−128"
    ],
    "why": "The signed range is −128 through 127 inclusive.",
    "stretch": "Model adding 120 and 15 in eight bits. How would you detect a signed overflow?"
  },
  {
    "id": "cf-11",
    "title": "Fractions in hardware",
    "goal": "Explain rounding in binary arithmetic",
    "intro": "Positions after a binary point have weights 1/2, 1/4, 1/8 and so on. A finite binary fraction is a whole number divided by a power of two. Floating point adds an exponent so a limited number of significant bits can cover very different scales.",
    "example": "print(0.5 + 0.25)\nprint(0.1 + 0.2)\nprint(abs(0.1 + 0.2 - 0.3) < 1e-12)",
    "trace": "One half and one quarter terminate exactly. One tenth repeats in binary. Rounding each operand and their sum leaves a small residual. Choose tolerances according to the scale and purpose of the measurement.",
    "practice": {
      "prompt": "What is binary 0.101 in decimal?",
      "result": 0.625,
      "solution": "Add one half and one eighth. The quarter position is zero."
    },
    "task": "Decode the unsigned integer raw when the lowest places represent f fractional bits.",
    "starter": "def fixed(raw,f):\n    pass",
    "hint": "Moving the binary point one place left divides by two. Repeat that scale for f places.",
    "answer": "def fixed(raw,f):\n    return raw / (2 ** f)",
    "tests": "abs(fixed(5,3) - (0.625)) < 1e-6\nabs(fixed(12,2) - (3.0)) < 1e-6\nabs(fixed(0,6) - (0.0)) < 1e-6",
    "question": "Which fraction terminates in binary?",
    "options": [
      "3/8",
      "1/3",
      "1/10"
    ],
    "why": "Eight is a power of two. The other reduced denominators contain factors other than two.",
    "stretch": "Increase the fractional precision of a fixed eight-bit format and explain how the largest representable value changes."
  },
  {
    "id": "cf-12",
    "title": "Inside the CPU",
    "goal": "Trace a fetch, decode and execute cycle",
    "intro": "A CPU follows instructions. A program counter selects the next instruction, decoding identifies an operation, and execution updates registers or memory. Registers are small pieces of working storage inside the processor. Use one accumulator register in this toy machine.",
    "example": "acc = 0\nfor pc, n in enumerate([4, 3, -2]):\n    acc += n\n    print(pc, acc)",
    "trace": "Each instruction here adds its operand. The counter visits 0, 1 and 2 while the accumulator takes values 4, 7 and 5. A jump would change the next counter instead of advancing normally.",
    "practice": {
      "prompt": "An accumulator starts at 5, adds 8, then subtracts 4. What remains?",
      "result": 9,
      "solution": "Carry the updated value into the next instruction. 5 + 8 gives 13, then 13 − 4 gives 9."
    },
    "task": "Execute pairs of SET and ADD instructions starting from zero. SET overwrites the old value.",
    "starter": "def execute(program):\n    pass",
    "hint": "Unpack each pair into op and n. SET replaces the accumulator. ADD uses the old value.",
    "answer": "def execute(program):\n    acc = 0\n    for op,n in program:\n        acc = n if op == \"SET\" else acc + n\n    return acc",
    "tests": "execute([]) == 0\nexecute([(\"ADD\",4),(\"SET\",2)]) == 2\nexecute([(\"SET\",8),(\"ADD\",-3)]) == 5",
    "question": "What points to the next instruction in this model?",
    "options": [
      "Program counter",
      "Accumulator",
      "Display buffer"
    ],
    "why": "The accumulator stores data while the counter controls instruction selection.",
    "stretch": "Add a multiply instruction. Show a pair of instructions whose order changes the result."
  },
  {
    "id": "cf-13",
    "title": "Clock cycles and throughput",
    "goal": "Estimate execution time from work and clock rate",
    "lab": "clock",
    "intro": "A clock ticks at a frequency measured in cycles per second. One GHz means a billion cycles per second. Multiply instruction count by average cycles per instruction (CPI) to estimate total cycles. Divide by frequency to get elapsed CPU time in this simplified model.",
    "example": "instructions = 6_000_000\ncycles = instructions * 2\nprint(cycles / 3_000_000_000 * 1000, \"ms\")",
    "trace": "Twelve million cycles at three billion per second take 0.004 seconds, or 4 ms. A faster clock can still lose if the other machine needs fewer instructions or cycles.",
    "practice": {
      "prompt": "How many milliseconds do 20 million cycles take at 2 GHz?",
      "result": 10,
      "solution": "Divide 20 million by 2 billion to get 0.01 seconds. Multiply by 1,000 for milliseconds."
    },
    "task": "Given millions of instructions, CPI and positive GHz, return milliseconds.",
    "starter": "def runtime(millions,cpi,ghz):\n    pass",
    "hint": "Millions of cycles divided by billions of cycles per second already gives milliseconds.",
    "answer": "def runtime(millions,cpi,ghz):\n    return millions * cpi / ghz",
    "tests": "abs(runtime(6,2,3) - (4.0)) < 1e-6\nabs(runtime(10,1.5,3) - (5.0)) < 1e-6\nabs(runtime(0,4,2) - (0.0)) < 1e-6",
    "question": "At fixed frequency and instruction count, halving CPI does what?",
    "options": [
      "Halves time",
      "Doubles time",
      "Leaves time unchanged"
    ],
    "why": "Half the cycles require half as many ticks.",
    "stretch": "Compare two processors with different clock rates on an identical workload. Include the assumptions in your answer."
  },
  {
    "id": "cf-14",
    "title": "Memory addresses and layout",
    "goal": "Locate an element in a contiguous array",
    "intro": "Imagine memory as a long row of numbered byte slots. An address names a slot. In a packed array every element occupies the same number of bytes. The base address identifies element zero and the stride gives the distance between element starts.",
    "example": "base, stride = 1000, 4\nfor index in range(4):\n    print(index, base + index * stride)",
    "trace": "The element starts are 1000, 1004, 1008 and 1012. Index two is the third element. This models packed numeric storage. Python lists instead hold references to objects.",
    "practice": {
      "prompt": "With base 200 and eight bytes per item, where does element index 5 start?",
      "result": 240,
      "solution": "Skip five elements of eight bytes each and add the 40-byte offset to 200."
    },
    "task": "Compute the byte address in a packed row-major table. Indices start at zero.",
    "starter": "def address(base,row,col,cols,size):\n    pass",
    "hint": "Skip row complete rows, then col more elements. Convert this element offset to bytes before adding the base.",
    "answer": "def address(base,row,col,cols,size):\n    return base + (row * cols + col) * size",
    "tests": "address(100,0,0,4,8) == 100\naddress(0,2,1,4,2) == 18\naddress(200,1,3,5,4) == 232",
    "question": "Which traversal usually accesses adjacent elements in row-major storage?",
    "options": [
      "Across a row",
      "Down a column of a wide table",
      "Random rows"
    ],
    "why": "Adjacent columns share a row and their addresses differ by one element size.",
    "stretch": "Compute the address gap between two adjacent rows at the same column. Compare it with one cache line."
  },
  {
    "id": "cf-15",
    "title": "Locality and cache lines",
    "goal": "Predict hits in a tiny cache",
    "lab": "cache",
    "intro": "A cache keeps recently fetched blocks close to the processor. A hit finds a requested block already present. A miss fetches it from a slower layer. Spatial locality means nearby addresses are reused, while temporal locality means the same data returns soon.",
    "example": "line = None\nfor address in [0,1,3,4,0]:\n    block = address // 4\n    print(address, \"hit\" if block == line else \"miss\")\n    line = block",
    "trace": "With one four-byte line, 0 loads block zero. Both 1 and 3 hit. Address 4 replaces it with block one, so the return to 0 misses. Changing capacity changes that conclusion.",
    "practice": {
      "prompt": "For an empty one-line cache with four-byte blocks, how many misses occur for 0, 2, 4, 7, 1?",
      "result": 3,
      "solution": "The block sequence is 0, 0, 1, 1, 0. Count the initial load and two changes."
    },
    "task": "Count misses with one initially empty cache line and positive block size.",
    "starter": "def misses(addresses,size):\n    pass",
    "hint": "Use None as the initial block. Count each change of block including the first load.",
    "answer": "def misses(addresses,size):\n    last = None\n    count = 0\n    for address in addresses:\n        block = address // size\n        count += block != last\n        last = block\n    return count",
    "tests": "misses([],4) == 0\nmisses([0,2,4,7,1],4) == 3\nmisses([8,8,8],8) == 1",
    "question": "Reusing the same variable soon is an example of what?",
    "options": [
      "Temporal locality",
      "Spatial locality only",
      "A page fault"
    ],
    "why": "Temporal locality describes reuse close in time.",
    "stretch": "Compare sequential addresses with a stride equal to the block size for the same number of reads."
  },
  {
    "id": "cf-16",
    "title": "Project · Cache simulator",
    "goal": "Model conflicts and estimate access cost",
    "lab": "cache",
    "intro": "In a direct-mapped cache each memory block has exactly one possible slot. Divide an address by the block size and discard the remainder to get a block number. Its remainder after division by slot count gives the slot. Store a tag so two different blocks mapped there remain distinguishable.",
    "example": "slots = [None,None]\nfor block in [0,1,2,0,1]:\n    i = block % 2\n    print(block, slots[i] == block)\n    slots[i] = block",
    "trace": "Blocks 0 and 2 conflict in slot zero. Block 1 survives in slot one and the final reference hits. Extra capacity helps only if the mapping allows the active blocks to coexist.",
    "practice": {
      "prompt": "An empty direct-mapped cache has two slots. Block b uses slot b modulo 2. How many misses occur for blocks 0, 1, 0, 2, 0?",
      "result": 4,
      "solution": "The third access hits. The fourth evicts block zero and the fifth brings it back."
    },
    "task": "Simulate a cold direct-mapped cache. Return a pair of hits and misses from byte addresses, bytes per block and number of slots.",
    "starter": "def simulate(addresses,size,n):\n    pass",
    "hint": "Use block % n for the slot. Compare the old tag before overwriting it. Hits plus misses equals the trace length.",
    "answer": "def simulate(addresses,size,n):\n    slots = [None] * n\n    hits = 0\n    for address in addresses:\n        block = address // size\n        i = block % n\n        hits += slots[i] == block\n        slots[i] = block\n    return hits, len(addresses)-hits",
    "tests": "simulate([0,4,0,8,0],4,2) == (1,4)\nsimulate([1,2,3],4,1) == (2,1)\nsimulate([],8,4) == (0,0)\nsimulate([0,8,0],4,3) == (1,2)",
    "question": "Why store the block number in each occupied slot?",
    "options": [
      "Different blocks can share a slot",
      "Each block has exactly one byte",
      "Slots never change"
    ],
    "why": "A tag distinguishes a true hit from an address that collides with the resident block.",
    "stretch": "Charge one cycle for every lookup and 30 extra per miss. Find a trace where increasing slot count from two to three increases conflicts."
  },
  {
    "id": "cf-17",
    "title": "Programs and processes",
    "goal": "Separate instructions from running state",
    "intro": "A program file can be launched more than once. Each running process has its own execution state and virtual address space. The operating system manages these processes and provides services through system calls. Two processes may share read-only code while keeping separate writable data.",
    "example": "states = {\"A\":0,\"B\":0}\nfor name in \"AABA\":\n    states[name] += 1\nprint(states)",
    "trace": "The same increment instruction runs four times. The simulated A state reaches 3 and B reaches 1. The dictionary models independent counters inside one Python process.",
    "practice": {
      "prompt": "Four processes share a single 6 MiB code image and need 3 MiB of private data each. How many MiB in total?",
      "result": 18,
      "solution": "Count the shared image once and add four private allocations. Ignore all other overhead."
    },
    "task": "Return total memory for n active processes sharing code. Return zero if none run.",
    "starter": "def memory(n,code,private):\n    pass",
    "hint": "Handle zero processes separately. Only the private allocation scales with the count.",
    "answer": "def memory(n,code,private):\n    return code + n*private if n else 0",
    "tests": "memory(4,6,3) == 18\nmemory(1,7,2) == 9\nmemory(0,5,3) == 0",
    "question": "What distinguishes two launches of the same program?",
    "options": [
      "Separate running state",
      "Different source code is required",
      "A different physical computer is required"
    ],
    "why": "Processes have distinct identities even when the executable is identical.",
    "stretch": "Sketch what an operating system must save when it pauses one process and resumes another."
  },
  {
    "id": "cf-18",
    "title": "CPU scheduling",
    "goal": "Compare response time and completion time",
    "intro": "A ready queue contains work waiting for a processor. First come, first served runs each job to completion. Round robin instead grants each ready job a time slice. Response measures the delay until first service. Turnaround measures the interval from arrival to completion.",
    "example": "clock = 0\nfor job in [6,2,1]:\n    print(\"start\",clock)\n    clock += job\n    print(\"finish\",clock)",
    "trace": "With simultaneous arrivals, starts are 0, 6 and 8. Finishes are 6, 8 and 9. A shorter first job reduces the wait of every later one. This example ignores switching costs.",
    "practice": {
      "prompt": "Jobs of length 4, 1 and 3 arrive together in that order. What is their total waiting time under first come, first served?",
      "result": 9,
      "solution": "The starts are 0, 4 and 5. Add them because all arrival times are zero."
    },
    "task": "Return each start time for simultaneous jobs executed in order.",
    "starter": "def starts(jobs):\n    pass",
    "hint": "Append the current clock before adding the duration of the next job.",
    "answer": "def starts(jobs):\n    clock = 0\n    out = []\n    for job in jobs:\n        out.append(clock)\n        clock += job\n    return out",
    "tests": "starts([]) == []\nstarts([4,1,3]) == [0,4,5]\nstarts([9]) == [0]",
    "question": "Which policy gives waiting jobs recurring turns?",
    "options": [
      "Round robin",
      "Run the first job until it ends",
      "Never preempt the longest job"
    ],
    "why": "Each unfinished job returns to the back of the ready queue after its slice.",
    "stretch": "Trace two jobs of lengths 6 and 2 with a slice of 2. Add a switching cost and compare turnaround."
  },
  {
    "id": "cf-19",
    "title": "Virtual memory",
    "goal": "Translate a virtual address into a physical one",
    "intro": "Virtual memory divides a process address space into pages. RAM is divided into equal-sized frames. A page table maps a virtual page number to its current frame. Translation replaces the page number while keeping the byte offset. A missing mapping may require OS intervention.",
    "example": "address, size = 29, 8\npage, offset = divmod(address,size)\ntable = {3:7}\nprint(page,offset,table[page]*size + offset)",
    "trace": "Twenty-nine is three complete pages plus five bytes. Page three maps to frame seven. The physical address is 7 × 8 + 5 = 61. Adjacent virtual pages need not have adjacent frames.",
    "practice": {
      "prompt": "With page size 16, virtual address 37 maps through page 2 to frame 9. What is its physical address?",
      "result": 149,
      "solution": "The offset is 37 − 32 = 5. Add it to frame nine’s base of 144."
    },
    "task": "Translate a virtual address. Return None if its page is missing. Frame zero is valid.",
    "starter": "def translate(addr,size,table):\n    pass",
    "hint": "Use divmod to get the page and offset. Check membership in the table rather than the truthiness of a frame.",
    "answer": "def translate(addr,size,table):\n    page,offset = divmod(addr,size)\n    if page not in table:\n        return None\n    return table[page]*size + offset",
    "tests": "translate(37,16,{2:9}) == 149\ntranslate(17,16,{1:0}) == 1\ntranslate(32,8,{}) == None",
    "question": "Which part survives translation unchanged?",
    "options": [
      "Offset within a page",
      "Virtual page number always",
      "Process ID as a physical address"
    ],
    "why": "The frame has the same size as the original page.",
    "stretch": "Split an access that crosses a page boundary into two translations. Try nonadjacent frames."
  },
  {
    "id": "cf-20",
    "title": "Threads and interleaving",
    "goal": "Reconstruct a lost update",
    "intro": "Threads in a process can see common data. A read, modify and write sequence can overlap another sequence. If both workers read the same old value, the later write can erase an earlier update. Protecting the entire operation with a shared lock prevents this particular interleaving.",
    "example": "counter = 5\na = counter\nb = counter\ncounter = a+1\ncounter = b+1\nprint(counter)",
    "trace": "Both reads see 5. Both writes store 6. The intended total was 7. A lock around only the writes still allows stale reads. The order above deliberately simulates the failure without nondeterministic scheduling.",
    "practice": {
      "prompt": "Three workers read 10 before any writes, then each stores its snapshot plus one. What final value is visible?",
      "result": 11,
      "solution": "Every worker computed 11 from the same snapshot. The last write also stores 11."
    },
    "task": "For a nonnegative number of workers sharing one snapshot, return the final value with the race and with serialized increments.",
    "starter": "def compare(start,n):\n    pass",
    "hint": "A nonempty group with one snapshot adds one in total. A serialized group adds once per worker.",
    "answer": "def compare(start,n):\n    return start + int(n>0), start+n",
    "tests": "compare(10,3) == (11,13)\ncompare(4,0) == (4,4)\ncompare(0,1) == (1,1)",
    "question": "Which region must use the same lock?",
    "options": [
      "Read through write",
      "Only the last write",
      "Only the initial read"
    ],
    "why": "The critical section needs to protect every step that relies on the old value.",
    "stretch": "Write down two interleavings of three workers that produce different final counts."
  },
  {
    "id": "cf-21",
    "title": "Storage and I/O",
    "goal": "Split fixed latency from transfer time",
    "lab": "transfer",
    "intro": "Reading data has a setup cost and a transfer cost. Latency describes waiting before useful work can proceed. Bandwidth describes how much data moves per unit time. For serialized requests, repeated setup can dominate even when the total bytes stay fixed.",
    "example": "for requests in [1,10,100]:\n    print(requests * 2 + 20 / 100 * 1000)",
    "trace": "Twenty MB at 100 MB per second takes 200 ms. With 2 ms per request the totals become 202, 220 and 400 ms. Real requests may overlap or hit caches. This model assumes neither.",
    "practice": {
      "prompt": "Ten serialized requests each take 3 ms to set up. They move 5 MB in total at 100 MB/s. How many milliseconds overall?",
      "result": 80,
      "solution": "Setup costs 30 ms. Transfer takes 0.05 seconds or 50 ms."
    },
    "task": "Return total milliseconds from request count, setup ms, total MB and positive MB/s.",
    "starter": "def read_ms(count,setup,mb,rate):\n    pass",
    "hint": "Add setup for every request but charge the total transferred MB only once. Convert seconds to milliseconds.",
    "answer": "def read_ms(count,setup,mb,rate):\n    return count*setup + 1000*mb/rate",
    "tests": "abs(read_ms(10,3,5,100) - (80.0)) < 1e-6\nabs(read_ms(1,2,20,100) - (202.0)) < 1e-6\nabs(read_ms(0,2,0,50) - (0.0)) < 1e-6",
    "question": "What can batching reduce in this model?",
    "options": [
      "Number of setup costs",
      "Size of each byte",
      "Time per byte by definition"
    ],
    "why": "Combining requests amortizes a fixed cost over more useful data.",
    "stretch": "Find the request count where setup and transfer take equal time for the worked example."
  },
  {
    "id": "cf-22",
    "title": "Directories and permissions",
    "goal": "Interpret access flags as bits",
    "lab": "bits",
    "intro": "In the basic Unix mode model each of owner, group and others receives three permission bits. Read has weight 4, write 2 and execute 1. On directories execute permits traversal and read permits listing names. This lesson ignores extra policies and privileged users.",
    "example": "for mode in (4,5,6,7):\n    print(mode, bool(mode & 4), bool(mode & 2), bool(mode & 1))",
    "trace": "The bitwise AND operator isolates the flags shared by two patterns. Mode 5 combines read and execute. Mode 6 combines read and write. A multi-bit test needs all requested bits to be present.",
    "practice": {
      "prompt": "What single digit grants read and write without execute?",
      "result": 6,
      "solution": "Add 4 for reading and 2 for writing. Leave the low bit at zero."
    },
    "task": "Return True when the supplied three-bit mode contains every requested flag.",
    "starter": "def allows(mode,required):\n    pass",
    "hint": "Mask the mode with the requested bits using &. Compare the result to the entire request.",
    "answer": "def allows(mode,required):\n    return (mode & required) == required",
    "tests": "allows(6,4) == True\nallows(4,6) == False\nallows(5,0) == True\nallows(7,3) == True",
    "question": "For a directory, which permission allows looking up a known child name?",
    "options": [
      "Execute or search",
      "Write alone",
      "Read alone"
    ],
    "why": "Traversal is controlled by the search bit in this simplified model.",
    "stretch": "Decode 754 as three separate digits and describe the access of each group."
  },
  {
    "id": "cf-23",
    "title": "Queues and backpressure",
    "goal": "Track a producer that outpaces a consumer",
    "intro": "A queue buffers work between two stages. If arrivals consistently exceed service capacity, an unlimited queue grows. A finite buffer needs a policy for excess work. Backpressure asks the producer to slow down. Dropping excess work instead loses requests.",
    "example": "pending = 0\nfor incoming in [5,5,0,1]:\n    pending = max(0,pending + incoming - 3)\n    print(pending)",
    "trace": "Each tick accepts arrivals before serving up to three. The waiting counts are 2, 4, 1 and 0. A quiet interval lets the consumer catch up. Idle capacity cannot be stored for later.",
    "practice": {
      "prompt": "Start with an empty, unlimited queue. Each tick five jobs arrive and then four finish. How many remain after six ticks?",
      "result": 6,
      "solution": "The queue gains one per tick over six ticks."
    },
    "task": "Return the peak end-of-tick backlog for arrivals and fixed service capacity. Start empty.",
    "starter": "def peak(arrivals,service):\n    pass",
    "hint": "Track both current queue size and the largest value seen after service. Clamp the current size at zero.",
    "answer": "def peak(arrivals,service):\n    q = high = 0\n    for a in arrivals:\n        q = max(0,q+a-service)\n        high = max(q,high)\n    return high",
    "tests": "peak([5,5,0,1],3) == 4\npeak([],1) == 0\npeak([0,1,2],4) == 0",
    "question": "Why cannot a larger queue solve permanent overload?",
    "options": [
      "The long-run arrival rate still exceeds service",
      "Buffers make all work disappear",
      "Service rate automatically doubles"
    ],
    "why": "Extra space buys time but leaves the rate mismatch unchanged.",
    "stretch": "Limit the backlog to five and report rejected work. State whether admission happens before or after service."
  },
  {
    "id": "cf-24",
    "title": "Project · Round-robin scheduler",
    "goal": "Build a fair execution trace",
    "intro": "Model one CPU and a queue of jobs that arrive at time zero. Remove the front job, run for at most one quantum and enqueue the unfinished remainder at the back. Keep original job indices so completion times can be returned in input order.",
    "example": "from collections import deque\nq = deque([(\"A\",5),(\"B\",2)])\nwhile q:\n    name,left = q.popleft()\n    print(name,min(2,left))\n    if left > 2:\n        q.append((name,left-2))",
    "trace": "A gets two units, B finishes at time four and A takes two more turns ending at seven. With no idle gaps or switching costs the last completion must equal total work.",
    "practice": {
      "prompt": "Jobs A and B arrive at time zero and need 5 and 3 time units. Round robin starts with A, uses a quantum of 2 and has no switching cost. When does B finish?",
      "result": 7,
      "solution": "The slices are A2, B2, A2, B1 and A1. B finishes at 2 + 2 + 2 + 1."
    },
    "task": "Return completion times in original order. All durations and the quantum are positive integers. Handle an empty queue.",
    "starter": "def finish(jobs,quantum):\n    pass",
    "hint": "Use deque(enumerate(jobs)) to remember original positions. The last slice of a job can be shorter than the quantum.",
    "answer": "def finish(jobs,quantum):\n    from collections import deque\n    q = deque(enumerate(jobs))\n    times = [0]*len(jobs)\n    clock = 0\n    while q:\n        i,left = q.popleft()\n        used = min(left,quantum)\n        clock += used\n        if left > used:\n            q.append((i,left-used))\n        else:\n            times[i] = clock\n    return times",
    "tests": "finish([5,3],2) == [8,7]\nfinish([1,2,3],9) == [1,3,6]\nfinish([],1) == []\nfinish([2,2],1) == [3,4]",
    "question": "What if every duration fits inside one slice?",
    "options": [
      "First come, first served order",
      "The shortest always goes first",
      "Every job finishes simultaneously"
    ],
    "why": "Nothing gets requeued, so the original order is preserved.",
    "stretch": "Track response time as well. Compare quanta 1, 2 and 8 with a cost for switching between distinct jobs."
  },
  {
    "id": "cf-25",
    "title": "Packets and links",
    "goal": "Calculate serialization delay",
    "lab": "transfer",
    "intro": "A message moves over a link as bits. A packet wraps a payload in headers used for delivery. Serialization time is the time to put the bits on the link. Propagation is the time a signal spends traveling. The last bit must experience both.",
    "example": "payload,header = 1460,40\nbits = (payload+header)*8\nprint(bits / 12_000_000 * 1000)",
    "trace": "A 1,500-byte packet has 12,000 bits. At 12 million bits per second it takes 1 ms to transmit. This calculation excludes queueing and propagation. Mbps uses decimal millions of bits.",
    "practice": {
      "prompt": "How many milliseconds does a 1,000-byte packet take to transmit at 2 Mbps?",
      "result": 4,
      "solution": "Eight thousand bits divided by two million per second takes 0.004 seconds."
    },
    "task": "Return transmission time in ms given total bytes and a positive link rate in Mbps.",
    "starter": "def send_ms(size,mbps):\n    pass",
    "hint": "Multiply bytes by eight. One Mbps is a thousand bits per millisecond.",
    "answer": "def send_ms(size,mbps):\n    return size * 8 / (mbps * 1000)",
    "tests": "abs(send_ms(1000,2) - (4.0)) < 1e-6\nabs(send_ms(1500,12) - (1.0)) < 1e-6\nabs(send_ms(0,1) - (0.0)) < 1e-6",
    "question": "Increasing link speed directly reduces which component?",
    "options": [
      "Serialization",
      "Physical distance",
      "Speed-of-light travel time"
    ],
    "why": "A faster link sends the same number of bits in fewer seconds.",
    "stretch": "Split a payload into packets with 40-byte headers. Calculate the extra transmission cost for a smaller payload limit."
  },
  {
    "id": "cf-26",
    "title": "Address prefixes",
    "goal": "Group IPv4 addresses by shared leading bits",
    "lab": "bits",
    "intro": "An IPv4 address contains 32 bits written as four decimal bytes. A prefix length tells how many leading bits identify a network. With a /24 prefix the first three bytes are fixed. Increasing the prefix by one splits each address block in half.",
    "example": "for prefix in (24,25,26,32):\n    print(prefix,2**(32-prefix))",
    "trace": "Eight free bits give 256 addresses. Seven give 128 and six give 64. A /32 selects just one address. These counts include every bit pattern, irrespective of which ones a network assigns to hosts.",
    "practice": {
      "prompt": "How many total addresses are in a /27 block?",
      "result": 32,
      "solution": "Five bits remain after fixing 27. Two to the fifth power is 32."
    },
    "task": "Count all addresses for a valid prefix length between 0 and 32.",
    "starter": "def block_size(prefix):\n    pass",
    "hint": "Count the variable positions after the prefix. Each variable bit doubles the number of addresses.",
    "answer": "def block_size(prefix):\n    return 2 ** (32-prefix)",
    "tests": "block_size(32) == 1\nblock_size(24) == 256\nblock_size(0) == 4294967296",
    "question": "Which prefix selects the smaller address block?",
    "options": [
      "/28",
      "/24",
      "Both are identical"
    ],
    "why": "More fixed bits leave fewer variable positions.",
    "stretch": "List the four /26 ranges inside the documentation block 192.0.2.0/24 using the last byte."
  },
  {
    "id": "cf-27",
    "title": "From name to response",
    "goal": "Separate lookup, setup and server work",
    "intro": "DNS maps a host name to address information. A client can then establish a connection and exchange a request and response. A round trip (RTT) covers a message going out and a reply coming back. Count only dependencies on the critical path. This model uses explicitly specified serialized trips.",
    "example": "dns, rtt, server = 12, 30, 8\nfor trips in (3,1):\n    print(dns + trips*rtt + server)",
    "trace": "With a lookup, three trips and server work the total is 110 ms. Reusing a connection with one trip gives 50 ms under the same lookup assumption. Real protocol handshakes and cached lookups vary.",
    "practice": {
      "prompt": "A cached lookup costs zero. Two 45 ms trips and 15 ms of processing take how many ms?",
      "result": 105,
      "solution": "Add two round trips and one processing interval. The lookup contributes zero."
    },
    "task": "Return latency for a serialized request. Set dns to zero for a cache hit.",
    "starter": "def latency(dns,trips,rtt,server):\n    pass",
    "hint": "Only the round-trip delay repeats. Charge DNS and server work once each.",
    "answer": "def latency(dns,trips,rtt,server):\n    return dns + trips*rtt + server",
    "tests": "latency(12,3,30,8) == 110\nlatency(0,2,45,15) == 105\nlatency(1,1,1,1) == 3",
    "question": "What can a cached DNS answer remove?",
    "options": [
      "A fresh name lookup",
      "All server processing",
      "Every packet delay"
    ],
    "why": "The answer can already be available locally while the service remains remote.",
    "stretch": "Draw a timeline with two independent requests made in parallel after setup. Label the critical path."
  },
  {
    "id": "cf-28",
    "title": "Pipelines and bottlenecks",
    "goal": "Distinguish first-result latency from steady throughput",
    "intro": "A pipeline lets different stages work on different items simultaneously. The first item still visits every stage. Once full, a pipeline with dedicated stages and sufficient buffering can finish one item per slowest stage interval. Here every item has identical stage times.",
    "example": "stages = [2,5,3]\nfor n in (1,2,5):\n    print(sum(stages) + (n-1)*max(stages))",
    "trace": "The first item takes ten units. Later completions are five units apart. Five items finish at time 30. Making only the two-unit stage faster helps the first item but leaves the bottleneck intact.",
    "practice": {
      "prompt": "With stage times 3, 4 and 1, when does item six finish?",
      "result": 28,
      "solution": "The first takes eight. Five additional intervals of four give 28."
    },
    "task": "Compute ideal completion time for n identical items and a nonempty list of positive stage durations. Zero items take no time.",
    "starter": "def pipeline(stages,n):\n    pass",
    "hint": "Handle zero items before charging startup. The first item costs sum(stages) and each additional one costs max(stages).",
    "answer": "def pipeline(stages,n):\n    return sum(stages)+(n-1)*max(stages) if n else 0",
    "tests": "pipeline([3,4,1],6) == 28\npipeline([5],4) == 20\npipeline([1,2],0) == 0",
    "question": "Which stage sets the steady completion interval?",
    "options": [
      "Slowest stage",
      "First stage always",
      "Fastest stage"
    ],
    "why": "Every item needs service from the slowest stage, so faster stages eventually wait.",
    "stretch": "Compare splitting the longest stage into two equal independent stages with reducing its time by one unit."
  },
  {
    "id": "cf-29",
    "title": "Limits of parallelism",
    "goal": "Apply Amdahl’s law to a fixed workload",
    "lab": "speed",
    "intro": "Divide a job into serial work and perfectly parallel work. Normalize the original time to one. If the serial fraction is s and p workers divide the rest, the new time is s + (1 − s)/p. Speedup is original time divided by new time. Communication overhead reduces practical gains.",
    "example": "s = 0.2\nfor p in [1,2,4,16]:\n    print(p,1/(s+(1-s)/p))",
    "trace": "Four workers reduce the parallel part from 0.8 to 0.2. The serial part stays at 0.2, so total time is 0.4 and speedup is 2.5. Even infinitely many workers cannot remove the serial fifth.",
    "practice": {
      "prompt": "If a quarter of a fixed job is serial, what is the limiting speedup as worker count grows?",
      "result": 4,
      "solution": "The parallel term approaches zero. Divide one by the remaining quarter."
    },
    "task": "Compute ideal speedup for a serial fraction from zero to one and a positive worker count.",
    "starter": "def speedup(s,p):\n    pass",
    "hint": "Compute the new time as serial plus parallel time. Invert this fraction to obtain speedup.",
    "answer": "def speedup(s,p):\n    return 1 / (s+(1-s)/p)",
    "tests": "abs(speedup(0.2,4) - (2.5)) < 1e-6\nabs(speedup(0,8) - (8.0)) < 1e-6\nabs(speedup(1,100) - (1.0)) < 1e-6",
    "question": "Which assumption makes this estimate optimistic?",
    "options": [
      "No cost for coordination",
      "Every task is serial",
      "Workers always wait forever"
    ],
    "why": "Synchronization and communication consume time outside the ideal model.",
    "stretch": "Include an overhead of 0.01 times the number of extra workers. Search for the best worker count from 1 to 64."
  },
  {
    "id": "cf-30",
    "title": "Fault tolerance",
    "goal": "Model independent and shared failures",
    "intro": "Two replicas provide redundancy if either one can serve a request. For independent failures multiply their failure probabilities to find the chance both fail. Subtract from one for availability. A shared power supply introduces a common failure mode.",
    "example": "failure = 0.1\nfor copies in (1,2,3):\n    print(1 - failure**copies)",
    "trace": "With independent 10 percent failure chances, two copies both fail one percent of the time. Three fail together one tenth of one percent. This assumes instant failover and equal, independent replica behavior.",
    "practice": {
      "prompt": "At a random instant each of two independent replicas is down with probability 0.20. If either one can serve requests, what percentage availability does the pair provide?",
      "result": 96,
      "solution": "Both fail with probability 0.2 × 0.2 = 0.04. The complement is 0.96, or 96 percent."
    },
    "task": "Return availability as a fraction. A shared service must be up and at least one independent replica must work. shared_up is a probability.",
    "starter": "def available(shared_up,fail,n):\n    pass",
    "hint": "All n replicas fail with probability fail**n. Multiply the complement by the shared availability.",
    "answer": "def available(shared_up,fail,n):\n    return shared_up * (1 - fail**n)",
    "tests": "abs(available(1,0.2,2) - (0.96)) < 1e-6\nabs(available(0.9,0,3) - (0.9)) < 1e-6\nabs(available(1,1,2) - (0.0)) < 1e-6",
    "question": "What caps availability when every request uses the same power supply?",
    "options": [
      "Power supply availability",
      "Number of file names",
      "Total disk size"
    ],
    "why": "No replica can serve a request when their shared dependency is unavailable.",
    "stretch": "Compare an extra replica with improving the shared service. Explain which investment matters more for your chosen values."
  },
  {
    "id": "cf-31",
    "title": "Tail latency",
    "goal": "Measure slow requests with nearest-rank percentiles",
    "intro": "A mean spreads cost across every observation. A percentile reports a threshold for a chosen fraction of the sample. Under the nearest-rank convention, sort n observations and round p times n upward to a one-based rank for a fraction p greater than zero.",
    "example": "from math import ceil\ntimes = sorted([6,5,4,7,100])\nfor p in (0.5,0.8,0.95):\n    print(times[ceil(p*len(times))-1])",
    "trace": "The sorted observations are 4, 5, 6, 7 and 100. The 80th percentile is rank four, giving 7. The 95th is rank five, giving 100. Small samples cannot resolve rare events well.",
    "practice": {
      "prompt": "Using nearest rank, what is the 75th percentile of 9, 1, 4, 7?",
      "result": 7,
      "solution": "Sort into 1, 4, 7, 9 and take the third value because 0.75 × 4 equals 3."
    },
    "task": "Return the nearest-rank percentile for nonempty values and 0 < p ≤ 1. Do not mutate the input.",
    "starter": "def percentile(values,p):\n    pass",
    "hint": "Use ceil from math to round the rank upward. Index into a sorted copy.",
    "answer": "def percentile(values,p):\n    from math import ceil\n    return sorted(values)[ceil(p*len(values))-1]",
    "tests": "percentile([9,1,4,7],0.75) == 7\npercentile([1,99],1) == 99\npercentile([5],0.1) == 5",
    "question": "Why subtract one in the list index?",
    "options": [
      "Ranks start at one and indices at zero",
      "The largest value is invalid",
      "To remove an outlier"
    ],
    "why": "Rank one must select the first item at index zero.",
    "stretch": "Create two samples with equal means and different high percentiles. Explain how an average-only dashboard could miss the problem."
  },
  {
    "id": "cf-32",
    "title": "Capstone · Request simulator",
    "goal": "Combine queues, service time and a latency budget",
    "intro": "Model a single server in arrival order. The next start time is the later of the arrival time and the previous finish time. Completion adds service time. Subtract arrival to get response latency, which includes the waiting time. Count violations of a stated budget.",
    "example": "free = 0\nfor arrival, cost in [(0,4),(1,2),(8,1)]:\n    free = max(free,arrival)+cost\n    print(free,free-arrival)",
    "trace": "The first request finishes at 4. The second arrived at 1, waits three and finishes at 6. The third arrives after an idle gap and finishes at 9. Latencies are 4, 5 and 1. The server cannot process a request before it arrives.",
    "practice": {
      "prompt": "For arrivals 0, 2 and 3 with service times 5, 4 and 2, what is the last request’s latency?",
      "result": 8,
      "solution": "Finish times are 5, 9 and 11. The last request arrived at 3, so it spent eight units in the system."
    },
    "task": "Given ordered pairs of arrival and service time, return the latency list and the count strictly over budget. Keep input order for ties.",
    "starter": "def simulate(jobs,budget):\n    pass",
    "hint": "Track the next free time. Each start is max(free, arrival). Compare latency to the budget with strict >.",
    "answer": "def simulate(jobs,budget):\n    free = 0\n    times = []\n    for arrival,cost in jobs:\n        free = max(free,arrival)+cost\n        times.append(free-arrival)\n    return times,sum(t>budget for t in times)",
    "tests": "simulate([(0,4),(1,2),(8,1)],4) == ([4,5,1],1)\nsimulate([],0) == ([],0)\nsimulate([(0,5),(2,4),(3,2)],7) == ([5,7,8],1)\nsimulate([(1,2),(1,1)],3) == ([2,3],0)",
    "question": "When does service start immediately?",
    "options": [
      "The server is free by arrival",
      "The queue is long",
      "The job is short"
    ],
    "why": "An idle server can accept new work at its arrival time.",
    "stretch": "Extend the simulator to two servers by assigning work to the earliest available server. Compare p95 and violations on a burst of 100 jobs."
  }
];
