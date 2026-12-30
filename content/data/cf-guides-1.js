window.FoundationGuides = Object.assign(window.FoundationGuides || {}, {
  "cf-01": {
    "question": "Why can a shop display a total and still have no record of the sale?",
    "analogy": "Imagine a cashier with a desk, a calculator and a filing cabinet. The desk holds work in progress. A power cut clears it, but a filed receipt can be retrieved later.",
    "theory": "A program is a sequence of instructions. Data supplies the values those instructions operate on. At checkout a scanner supplies a product identifier, the program looks up a price and the CPU performs arithmetic. A register holds a small working value inside the CPU. RAM holds the larger working set. Displaying and saving are two separate outputs, so success at one tells you little about the other.",
    "table": [
      [
        "Event",
        "Working value",
        "Persistent record"
      ],
      [
        "Scan two items at 6",
        "price 6, count 2",
        "None"
      ],
      [
        "Compute and display",
        "12",
        "None"
      ],
      [
        "Confirm durable save",
        "12",
        "Receipt for 12"
      ]
    ],
    "pitfall": "Reopening a saved receipt after closing the application checks persistence across sessions. A power loss is a stronger test. Data can still be waiting in operating system buffers, so check what the storage system actually guarantees.",
    "experiment": "cart = [6, 6, 3]\nreceipt = sum(cart)\ncart.clear()\nprint(receipt, len(cart))",
    "expected": "15 0",
    "explanation": "The sum creates an integer. Emptying the list changes the cart but leaves that integer available. Both objects still live in memory in this simulation.",
    "review": [
      "What survives if the register loses power just after displaying 12?",
      "Assuming no earlier persistent write, the receipt cannot be recovered from ordinary RAM. A separately committed journal could change the answer."
    ],
    "notes": [
      "Store the unit price in a variable.",
      "Record how many items were scanned.",
      "Multiply price by count before assigning total.",
      "Send the result to standard output. This does not save a receipt."
    ]
  },
  "cf-02": {
    "question": "How many binary digits does a lift controller need to distinguish ten floors?",
    "analogy": "Draw a tree with two branches at every fork. After three choices there are eight endpoints. A fourth fork doubles that number even if the building has only ten floors.",
    "theory": "A bit distinguishes two states. With independent positions, the multiplication rule gives 2 × 2 × … × 2 = 2ⁿ patterns for n bits. For N possibilities, pick the smallest integer n with 2ⁿ ≥ N. Count from zero when assigning codes. The largest unsigned value is one less than the pattern count because zero uses one pattern.",
    "table": [
      [
        "Width",
        "Available codes",
        "Can label ten floors?"
      ],
      [
        "3 bits",
        "000 through 111, eight codes",
        "No"
      ],
      [
        "4 bits",
        "0000 through 1111, sixteen codes",
        "Yes"
      ],
      [
        "4 bits with ten assigned",
        "Six unused codes",
        "Reserve or reject them"
      ]
    ],
    "pitfall": "A four-bit code can represent sixteen choices, but decimal 16 itself needs five bits. Also, a label and a quantity can use the same bits with different meanings.",
    "experiment": "floors = 10\nwidth = (floors - 1).bit_length()\nprint(width, 2 ** width - floors)",
    "expected": "4 6",
    "explanation": "The largest label is 9. Its binary form 1001 needs four positions. Six patterns remain available.",
    "review": [
      "A controller reserves one code for faults. Can four bits identify sixteen floors?",
      "It needs seventeen distinct states including the fault, so five bits are necessary."
    ],
    "notes": [
      "Generate widths 0 through 4. Zero bits gives one empty pattern.",
      "Raise two to the current width and print the number of choices."
    ]
  },
  "cf-03": {
    "question": "How can a reader convert a binary number one digit at a time?",
    "analogy": "Appending 7 to decimal 23 makes 237 because the old digits move one place left. Appending a binary digit works the same way with a factor of two.",
    "theory": "Number positions from zero at the right. Each position contributes its digit multiplied by two raised to that position. For 1011 the sum is 8 + 0 + 2 + 1 = 11. Reading left to right gives the same result with a running total. All existing weights double as the next digit arrives, then the digit contributes either zero or one.",
    "table": [
      [
        "Prefix",
        "Update",
        "Total"
      ],
      [
        "1",
        "2 × 0 + 1",
        "1"
      ],
      [
        "10",
        "2 × 1 + 0",
        "2"
      ],
      [
        "101",
        "2 × 2 + 1",
        "5"
      ],
      [
        "1011",
        "2 × 5 + 1",
        "11"
      ]
    ],
    "pitfall": "A zero in the middle still shifts the earlier digits. Skipping it would turn 1011 into 111, changing eleven into seven.",
    "experiment": "digits = \"001011\"\nvalue = int(digits, 2)\nprint(value, format(value, \"06b\"))",
    "expected": "11 001011",
    "explanation": "Conversion to an integer loses the written width. The format request restores six places using leading zeros. The width in 06b is a minimum. Formatting 64 still gives seven bits.",
    "review": [
      "Does doubling a binary number always fit its original field?",
      "No. In four unsigned bits, 1001 represents 9. Doubling needs 10010, which requires five bits."
    ],
    "notes": [
      "Keep the digits as text so leading zeros are possible.",
      "An empty prefix contributes zero.",
      "Read one character at a time.",
      "Shift the old value and add the numeric digit.",
      "Display every prefix result, ending at 22."
    ]
  },
  "cf-04": {
    "question": "What does changing one digit of a web color actually do?",
    "analogy": "Think of each pair of hexadecimal digits as a two-wheel counter. The left wheel advances once for every sixteen clicks of the right wheel.",
    "theory": "Hexadecimal uses sixteen symbols, so one digit corresponds to four bits. In six-digit RGB notation each pair encodes one unsigned eight-bit channel. For a pair with high digit h and low digit l, its value is 16h + l. A is 10 and F is 15. The leading hash in a CSS color is a marker outside the six digits.",
    "table": [
      [
        "Pair in #2A80FF",
        "Calculation",
        "Channel"
      ],
      [
        "2A",
        "2 × 16 + 10",
        "Red 42"
      ],
      [
        "80",
        "8 × 16 + 0",
        "Green 128"
      ],
      [
        "FF",
        "15 × 16 + 15",
        "Blue 255"
      ]
    ],
    "pitfall": "Increasing an encoded channel by ten does not promise a fixed change in perceived brightness. The numerical code and the displayed light are related by a transfer function.",
    "experiment": "rgb = (42, 128, 255)\npairs = [format(x, \"02X\") for x in rgb]\nprint(\"#\" + \"\".join(pairs))",
    "expected": "#2A80FF",
    "explanation": "Each component is formatted as two uppercase hexadecimal digits. Joining in RGB order reconstructs the color.",
    "review": [
      "Which changes red more, 2A to 2B or 2A to 3A?",
      "Changing the low digit adds one. Changing the high digit adds sixteen. Green and blue stay fixed."
    ],
    "notes": [
      "Keep the six channel digits together without the hash.",
      "Start each two-character slice at the next even offset.",
      "Convert each pair with base 16 and print its decimal value."
    ]
  },
  "cf-05": {
    "question": "Why can two programs report different sizes for the same file?",
    "analogy": "A carton of twelve and a pack of ten can describe the same stock using different counts. Decimal and binary storage prefixes change the size of the measuring unit.",
    "theory": "Start with an exact byte count. Divide by 1,000 for kB or by 1,024 for KiB. For transfer rates, convert bytes into bits before dividing by bits per second. A storage quantity divided by a rate gives a time. The estimate assumes the stated rate carries useful data continuously. Protocol overhead and shared bandwidth usually extend it.",
    "table": [
      [
        "Quantity",
        "Conversion",
        "Result"
      ],
      [
        "1 MiB",
        "1,024 × 1,024",
        "1,048,576 B"
      ],
      [
        "Same file in bits",
        "1,048,576 × 8",
        "8,388,608 bits"
      ],
      [
        "At 8 Mb/s",
        "8,388,608 ÷ 8,000,000",
        "1.048576 seconds"
      ]
    ],
    "pitfall": "A lowercase b generally means bits and an uppercase B means bytes. Confusing the two creates an eightfold error even before prefix differences enter.",
    "experiment": "size_bytes = 2 ** 20\nrate_bps = 8_000_000\nprint(size_bytes * 8 / rate_bps)",
    "expected": "1.048576",
    "explanation": "The numerator is in bits and the denominator is in bits per second. Dividing cancels the bits and leaves seconds.",
    "review": [
      "Does 1 MB fit in a 1 MiB buffer?",
      "Yes. A decimal megabyte occupies 1,000,000 bytes, leaving 48,576 bytes free before metadata."
    ],
    "notes": [
      "Convert three binary kilobytes to bytes.",
      "Print the storage quantity with its unit.",
      "Multiply by eight to report the same data in bits."
    ]
  },
  "cf-06": {
    "question": "Why can two identical-looking names occupy different numbers of bytes?",
    "analogy": "A printed accent can be part of a letter or a separate mark placed over it. Both can look like a single symbol to the reader.",
    "theory": "Unicode assigns code points. Python strings count code points with len. UTF-8 encodes a Unicode scalar value using one to four bytes. A grapheme cluster is a unit a reader may perceive as one character and can span several code points. For a message limit, first identify which unit the receiving system counts.",
    "table": [
      [
        "Text",
        "Code points",
        "UTF-8 bytes"
      ],
      [
        "A",
        "U+0041",
        "1"
      ],
      [
        "é",
        "U+00E9",
        "2"
      ],
      [
        "e plus combining acute",
        "U+0065 and U+0301",
        "3"
      ],
      [
        "猫",
        "U+732B",
        "3"
      ]
    ],
    "pitfall": "Cutting a byte sequence at an arbitrary offset can split a UTF-8 character. Decode complete sequences and handle user-visible text boundaries separately.",
    "experiment": "import unicodedata as ud\ntext = \"e\" + chr(0x301)\nother = ud.normalize(\"NFC\", text)\nprint(len(text), len(other), len(other.encode(\"utf-8\")))",
    "expected": "2 1 2",
    "explanation": "NFC combines this pair into one code point. The composed form still needs two UTF-8 bytes. Normalization does not reduce every grapheme to one code point.",
    "review": [
      "Can three visible symbols fit a three-byte limit?",
      "Three ASCII letters fit. Three copies of 猫 need nine bytes. Count the encoded bytes before deciding."
    ],
    "notes": [
      "Try an ASCII letter, an accented letter, a CJK character and an emoji.",
      "Encode text explicitly as UTF-8 bytes.",
      "Compare Python string length, byte count and the hexadecimal bytes."
    ]
  },
  "cf-07": {
    "question": "Why can adding one byte to a file consume another entire block?",
    "analogy": "A warehouse rents whole shelves. One extra box can force you to rent another shelf even when most of it stays empty.",
    "theory": "A path describes how to find an entry. The file’s logical length tells you the byte count from start to end, including holes in sparse files. Under a simple fixed-block allocation model, divide the length by block size to get full blocks and a remainder. A positive remainder requires another block. Compare allocated bytes with logical length to measure unused space in the last block.",
    "table": [
      [
        "Length",
        "4,096-byte blocks",
        "Unused bytes"
      ],
      [
        "4,095",
        "1",
        "1"
      ],
      [
        "4,096",
        "1",
        "0"
      ],
      [
        "4,097",
        "2",
        "4,095"
      ]
    ],
    "pitfall": "A path object can describe a file that has never been created. Real allocation can also differ because of sparse regions, compression, inline data or filesystem metadata.",
    "experiment": "size, block = 4097, 4096\ncount = (size + block - 1) // block\nprint(count, count * block - size)",
    "expected": "2 4095",
    "explanation": "Adding block minus one before integer division rounds a nonnegative size up to the next block count without overcounting exact multiples.",
    "review": [
      "How many data blocks does an empty file need here?",
      "Zero. Directory entries and other metadata may still consume space outside the model."
    ],
    "notes": [
      "Import a class that manipulates Windows path syntax without touching storage.",
      "Join a directory and a filename using the path operator.",
      "Separate the enclosing directory from the final component.",
      "Divide into two complete blocks and 808 leftover bytes."
    ]
  },
  "cf-08": {
    "question": "How much memory does a camera frame need before compression?",
    "analogy": "Imagine wrapping each row of pixels separately. Even if two adjacent rows have spare bits, each new row must begin inside a fresh byte.",
    "theory": "For width W, channel count C and precision b bits per channel, one row contains W × C × b useful bits. Round that row up to whole bytes, then multiply by height H. If hardware requires a larger row alignment, round the row size up to that multiple. The resulting distance between row starts is the row stride.",
    "table": [
      [
        "13 by 5 monochrome frame",
        "Calculation",
        "Result"
      ],
      [
        "One row",
        "13 × 1 × 1",
        "13 bits"
      ],
      [
        "Stored row",
        "Round 13 ÷ 8 up",
        "2 bytes"
      ],
      [
        "Five rows",
        "5 × 2",
        "10 bytes"
      ],
      [
        "Unused row ends",
        "5 × 3",
        "15 bits"
      ]
    ],
    "pitfall": "Rounding only after multiplying by height gives nine bytes for 65 bits. That describes a continuous bit stream and violates this frame’s row boundary rule.",
    "experiment": "width, height = 13, 5\npacked = (width + 7) // 8\nstride = ((packed + 3) // 4) * 4\nprint(packed * height, stride * height)",
    "expected": "10 20",
    "explanation": "Four-byte alignment doubles storage in this tiny case. The same operation on a row already divisible by four adds nothing.",
    "review": [
      "What happens if we double both dimensions of a tightly packed eight-bit-per-channel RGB frame?",
      "At 640 × 480, three bytes per pixel require 921,600 bytes. At 1,280 × 960 the same format requires 3,686,400 bytes. Four times the pixels use four times the raw storage. The earlier one-bit image has different packing rules."
    ],
    "notes": [
      "Unpack width, height and RGB channel count.",
      "Count the bits across one eight-bit-per-channel row.",
      "Round the row size up to whole bytes.",
      "Report bytes per row and bytes for the complete frame."
    ]
  },
  "cf-09": {
    "question": "How do two switches become a one-bit adder?",
    "analogy": "Place two counters on a desk. If both positions contain a counter, exchange the pair for one counter in the next column.",
    "theory": "A truth table enumerates the four pairs of input bits. The low digit of their sum is one when exactly one input is set. That is XOR. The carry is one when both are set. That is AND. The identity a + b = 2 × carry + sum_bit explains why the two outputs reconstruct the original total. To add longer numbers, a full adder also accepts a carry from the preceding column.",
    "table": [
      [
        "Inputs",
        "Sum bit",
        "Carry"
      ],
      [
        "0 and 0",
        "0",
        "0"
      ],
      [
        "0 and 1",
        "1",
        "0"
      ],
      [
        "1 and 0",
        "1",
        "0"
      ],
      [
        "1 and 1",
        "0",
        "1"
      ]
    ],
    "pitfall": "Inclusive OR is true when both inputs are one. Substituting OR for XOR would therefore give the wrong low digit for binary 1 + 1.",
    "experiment": "a, b = 1, 1\ncarry, digit = a & b, a ^ b\nprint(carry, digit, 2 * carry + digit)",
    "expected": "1 0 2",
    "explanation": "The first two outputs spell binary 10. The last number is its decimal value.",
    "review": [
      "What if both inputs and the incoming carry are one?",
      "Three ones give decimal three, written 11 in binary. Both the outgoing carry and the low bit are one."
    ],
    "notes": [
      "Choose the first input bit.",
      "Try both possibilities for the second bit for each first bit.",
      "Print each pair with its AND carry and XOR sum bit."
    ]
  },
  "cf-10": {
    "question": "Why can the same byte mean 255 or negative one?",
    "analogy": "Picture a dial with 256 positions. Moving one step backward from zero lands at the last mark. The dial is unchanged when you relabel that mark as −1.",
    "theory": "In n-bit two’s complement, the leading bit contributes −2ⁿ⁻¹ and the lower positions retain positive weights. For eight bits, 11111111 contributes −128 + 127 = −1. Equivalently, subtract 256 from the unsigned value whenever bit seven is set. The range runs from −128 to 127 because one nonnegative pattern represents zero.",
    "table": [
      [
        "Pattern",
        "Unsigned",
        "Signed"
      ],
      [
        "01111111",
        "127",
        "127"
      ],
      [
        "10000000",
        "128",
        "−128"
      ],
      [
        "11111010",
        "250",
        "−6"
      ],
      [
        "11111111",
        "255",
        "−1"
      ]
    ],
    "pitfall": "Python integers grow as needed. A hardware-style wrapping result requires a declared width or an explicit mask. Other environments can reject overflow instead.",
    "experiment": "value = 127 + 1\nraw = value & 255\nsigned = raw if raw < 128 else raw - 256\nprint(value, signed)",
    "expected": "128 -128",
    "explanation": "Keeping the bottom eight bits produces the same raw pattern. Interpreting its highest bit with a negative weight changes its meaning.",
    "review": [
      "Why does negating −128 exceed the range of a signed eight-bit result?",
      "Its opposite is 128, one beyond the maximum. Widen the representation before taking the magnitude."
    ],
    "notes": [
      "Choose the values either side of the sign boundary and both endpoints.",
      "Keep the lower half and subtract 256 from the upper half."
    ]
  },
  "cf-11": {
    "question": "Why does adding two short decimals sometimes print extra digits?",
    "analogy": "Try paying with coins worth a half, a quarter, an eighth and so on. Some prices have an exact finite combination. For one tenth you can keep approaching the target without ever reaching it.",
    "theory": "Reduce a fraction to lowest terms. It has a finite binary expansion exactly when its denominator divides some power of two. A stored floating-point number also has limited precision and exponent range, so even a terminating expansion must fit. Near larger values the gaps between representable neighbors generally grow. Rounding occurs when converting input and during arithmetic.",
    "table": [
      [
        "Fraction",
        "Binary reasoning",
        "Outcome"
      ],
      [
        "1/2",
        "One half",
        "0.1 in binary"
      ],
      [
        "3/8",
        "One quarter plus one eighth",
        "0.011 in binary"
      ],
      [
        "1/10",
        "Denominator contains five",
        "Repeating binary digits"
      ]
    ],
    "pitfall": "A fixed tolerance is meaningful only relative to the scale and measurement units. Near zero include an absolute tolerance. For exact currency rules, consider integer minor units or decimal arithmetic.",
    "experiment": "from math import isclose\nx = 0.1 + 0.2\nprint(x == 0.3, isclose(x, 0.3))",
    "expected": "False True",
    "explanation": "On ordinary binary64 Python floats the two representations differ slightly. The default relative tolerance accepts this particular difference.",
    "review": [
      "Is 0.125 exactly representable here?",
      "Yes. It equals one eighth, so its binary expansion ends after three fractional places."
    ],
    "notes": [
      "Add two fractions with power-of-two denominators.",
      "Observe the rounded binary result for tenths.",
      "Compare the magnitude of the error against an explicit absolute threshold."
    ]
  },
  "cf-12": {
    "question": "How can one processor perform many different jobs?",
    "analogy": "A cook keeps a finger on the current recipe step and a mixing bowl with the partial result. Moving the finger changes which instruction comes next. Changing the bowl changes the data.",
    "theory": "In a simple machine the program counter identifies an instruction. Fetch obtains it, decode interprets its operation and operands, and execution computes a new state. An accumulator holds an intermediate number between instructions. A branch changes where execution continues. Real processors can overlap several steps, but this sequential model helps explain the visible outcome.",
    "table": [
      [
        "Instruction",
        "Accumulator before",
        "Accumulator after"
      ],
      [
        "Load 4",
        "Unspecified",
        "4"
      ],
      [
        "Add 3",
        "4",
        "7"
      ],
      [
        "Subtract 2",
        "7",
        "5"
      ],
      [
        "Store",
        "5",
        "5 and a copy in memory"
      ]
    ],
    "pitfall": "The program counter and the accumulator have different purposes. A loop can revisit the same instruction while the data changes on every pass.",
    "experiment": "acc = 3\nvisits = 0\nwhile acc > 0:\n    acc -= 1\n    visits += 1\nprint(acc, visits)",
    "expected": "0 3",
    "explanation": "The same decrement is executed three times. The loop exits as soon as the condition is false.",
    "review": [
      "What happens if the decrement is removed?",
      "The condition stays true and the loop cannot finish by itself. Reason about the state change before running such a loop."
    ],
    "notes": [
      "Initialize the accumulator to zero.",
      "Pair each operand with its position in this simulated stream.",
      "Add the current operand to the saved result.",
      "Print the simulated instruction position and current accumulator."
    ]
  },
  "cf-13": {
    "question": "Can a slower clock finish the same job sooner?",
    "analogy": "A fast conveyor carrying small loads can lose to a slower conveyor carrying more per trip. Clock frequency only measures how many ticks occur each second.",
    "theory": "For a fixed task, count the instructions actually executed. Multiply by average cycles per instruction, or CPI, to obtain cycles. Divide by cycles per second for CPU seconds. Different instruction sets, compiler choices, cache misses and overlapping execution all affect this comparison. Latency describes one job. Throughput describes completed jobs per unit time.",
    "table": [
      [
        "Machine",
        "Work for one job",
        "CPU time"
      ],
      [
        "A at 3 GHz",
        "6 million instructions × 2 CPI",
        "4 ms"
      ],
      [
        "B at 2 GHz",
        "6 million instructions × 1 CPI",
        "3 ms"
      ],
      [
        "Ratio",
        "4 divided by 3",
        "B is about 1.33 times as fast"
      ]
    ],
    "pitfall": "A CPI below one is possible when a processor completes several instructions per cycle on average. Waiting for external storage can also make elapsed time exceed CPU time.",
    "experiment": "for ghz, cpi in [(3, 2), (2, 1)]:\n    cycles = 6_000_000 * cpi\n    print(round(1000 * cycles / (ghz * 10**9)))",
    "expected": "4\n3",
    "explanation": "The higher clock cannot compensate for twice as many cycles per instruction in this example.",
    "review": [
      "If the clock doubles and CPI doubles, what happens?",
      "With a fixed instruction count the changes cancel. CPU time stays the same."
    ],
    "notes": [
      "Write six million using separators for readability.",
      "Use two cycles per instruction to estimate total work.",
      "Convert cycles to seconds at three GHz, then multiply by a thousand."
    ]
  },
  "cf-14": {
    "question": "How does a program find row two, column one without scanning the grid?",
    "analogy": "Seats in a theater are numbered across each row before the next row begins. To locate a seat, skip all complete rows first.",
    "theory": "In a tightly packed row-major matrix with C columns, zero-based row r and column c occupy element r × C + c. Multiply that index by the element size in bytes and add the starting address. If rows contain padding, use the actual row stride instead. This model describes a flat buffer. Python lists of lists can refer to separately allocated rows.",
    "table": [
      [
        "Four columns, four bytes each",
        "Element number",
        "Address from base 1000"
      ],
      [
        "Row 0 column 0",
        "0",
        "1000"
      ],
      [
        "Row 0 column 3",
        "3",
        "1012"
      ],
      [
        "Row 1 column 0",
        "4",
        "1016"
      ],
      [
        "Row 2 column 1",
        "9",
        "1036"
      ]
    ],
    "pitfall": "An address calculation alone does not enforce shape. Column four is invalid for this matrix even though its computed address can coincide with the next row.",
    "experiment": "base, row_stride = 1000, 20\nrow, col = 2, 1\nprint(base + row * row_stride + col * 4)",
    "expected": "1044",
    "explanation": "Each padded row adds four unused bytes. Two preceding rows add eight extra bytes compared with the packed example.",
    "review": [
      "What is the stride when walking down a column?",
      "It is the distance between row starts, sixteen bytes for the packed case and twenty for the padded case."
    ],
    "notes": [
      "Define the starting address and byte distance between neighbors.",
      "Visit four zero-based positions.",
      "Scale the index before adding the base address."
    ]
  },
  "cf-15": {
    "question": "Why can reading an unused neighbor be fast?",
    "analogy": "Fetching one page from a shelf also brings nearby words within reach. A cache line groups neighboring bytes in much the same way.",
    "theory": "Assume one initially empty line that holds four consecutive aligned bytes. Integer division by four gives the block number. A request hits when this block is already resident. Otherwise the cache fetches the block and replaces the previous one. Spatial locality exploits nearby bytes, while temporal locality exploits returning to recently accessed data before eviction.",
    "table": [
      [
        "Byte request",
        "Resident block after access",
        "Outcome"
      ],
      [
        "0",
        "0",
        "Cold miss"
      ],
      [
        "3",
        "0",
        "Hit on neighbor"
      ],
      [
        "4",
        "1",
        "Miss and evict block 0"
      ],
      [
        "0",
        "0",
        "Miss despite earlier use"
      ]
    ],
    "pitfall": "A high hit rate can coexist with expensive stalls. Compute average access time using the extra miss penalty, keeping it distinct from the complete time for a miss.",
    "experiment": "hit_time, penalty = 2, 60\nmisses, accesses = 3, 4\nprint(hit_time + penalty * misses / accesses)",
    "expected": "47.0",
    "explanation": "Every request pays two time units. Three of four requests pay another sixty, contributing forty-five units on average.",
    "review": [
      "Would requests 0, 1, 2, 3 have the same cost?",
      "One initial miss and three hits cost 4 × 2 + 60 = 68 units in total. Divide by four for an average of 17 units per access."
    ],
    "notes": [
      "Mark the single cache position as initially empty.",
      "Feed the simulator a sequence of byte addresses.",
      "Map each address to an aligned four-byte block.",
      "Compare before replacing the resident block.",
      "Keep the block for the next request."
    ]
  },
  "cf-16": {
    "question": "Why can an empty cache slot stay unused during repeated misses?",
    "analogy": "Imagine a coat check where every ticket ending in an even number must use one particular hook. Two coats can compete for that hook while another sits empty.",
    "theory": "Direct mapping chooses a slot by taking the block number modulo the number of slots. For S slots, quotient and remainder of block divided by S form a tag and index. A hit requires a valid entry and a matching tag. Storing the entire block number in a simulator also works. Real hardware can omit the index from the stored identifier because the placement already supplies it.",
    "table": [
      [
        "Block request with two slots",
        "Contents after request",
        "Outcome"
      ],
      [
        "0",
        "0 and empty",
        "Miss"
      ],
      [
        "2",
        "2 and empty",
        "First visit to block 2, evict block 0"
      ],
      [
        "0",
        "0 and empty",
        "Conflict miss, evict block 2"
      ],
      [
        "1",
        "0 and 1",
        "Miss"
      ],
      [
        "0",
        "0 and 1",
        "Hit"
      ]
    ],
    "pitfall": "Checking only whether a slot is occupied produces false hits. A separate valid flag or an impossible initial marker distinguishes an empty slot from a cached block numbered zero.",
    "experiment": "blocks = [0, 2, 0, 2]\nfor slots in (2, 3):\n    print([b % slots for b in blocks])",
    "expected": "[0, 0, 0, 0]\n[0, 2, 0, 2]",
    "explanation": "The first mapping makes the two blocks evict one another. In the second mapping both survive after their initial misses.",
    "review": [
      "Could two slots hold blocks 0 and 2 at the same time?",
      "Yes, if either block can occupy either slot. A fully associative cache trades placement flexibility for more comparisons."
    ],
    "notes": [
      "Create two empty slots.",
      "Process requests that include a conflict.",
      "Compute the only allowed position for this block.",
      "Report whether the old identifier matches.",
      "Install the requested identifier even after a miss."
    ]
  }
});
