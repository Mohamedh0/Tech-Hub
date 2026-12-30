// Rich, self-contained tutorial articles for Computer Vision lessons.
// Rendered via TechMD.render inside course-view.js and included in exported notebooks.
window.LessonArticles = Object.assign(window.LessonArticles || {}, {
  "cv-00": `
## What Is a Digital Image? — Complete Guide

A **raster image** arranges pixels in rows and columns. A grayscale pixel can store one intensity. A color pixel can store several channel values. A camera can sample a scene, or software can generate the grid directly.

> [!NOTE]
> Converting a real-world scene into a digital image requires two fundamental steps: **sampling** (dividing continuous space into a discrete grid of rows and columns) and **quantization** (rounding each pixel's continuous brightness into a finite set of integer levels, such as \`0\` to \`255\`).

---

### 1. Core Image Representations & Types

| Image Type | Array Shape | Value Range | Typical Dtype | Common Use |
| --- | --- | --- | --- | --- |
| **Binary mask** | \`(H,W)\` | Two values such as 0 and 1 | A Boolean or uint8 array commonly stores a byte per entry, even though one bit would encode two states | Foreground labels |
| **Grayscale (8-bit)** | \`(H, W)\` | \`0\` (black) to \`255\` (white) | \`uint8\` | Medical X-rays, edge detection, classic CV |
| **RGB Color (24-bit)** | \`(H, W, 3)\` | \`0–255\` per Red, Green, Blue channel | \`uint8\` | Standard photos, web images, CNN inputs |
| **Normalized Float** | \`(H, W, 3)\` or \`(3, H, W)\` | \`0.0–1.0\` or z-scored | \`float32\` | Deep learning training & inference |

- **Spatial resolution** describes the number of rows and columns. More samples can capture finer detail if it exists in the source. Enlarging a blurry image cannot recover missing detail by itself.
- **Bit Depth (\`b\`):** Number of bits per pixel channel. An \`b\`-bit channel stores \`2^b\` distinct intensity levels (e.g., \`8-bit → 2⁸ = 256\` levels; \`16-bit → 65,536\` levels).
- **Dynamic range** compares the strongest and weakest distinguishable signals. Bit depth sets the number of possible codes. Two cameras with the same bit depth may capture different signal ranges.

---

### 2. Core Rules of Digital Image Geometry

| Rule | What It Means | Practical Consequence |
| --- | --- | --- |
| **Origin at Top-Left** | Pixel \`(row=0, col=0)\` sits at the **top-left** corner | Row index \`y\` increases **downward**, opposite to standard math plots |
| **Index order** | The array here uses \`img[y, x]\` | The first index selects a row regardless of how the underlying bytes are laid out |
| **Memory Scales Quadratically** | \`Bytes = H × W × C × bytes_per_element\` | Doubling both \`H\` and \`W\` increases pixel count and RAM by \`4×\` |
| **Lossy vs. Lossless Storage** | JPEG discards high-frequency detail; PNG preserves exact bits | Never save training masks as JPEG—compression artifacts corrupt class IDs |

---

### 3. Worked Calculation: Sampling & Memory Footprint

Consider a tiny \`2 × 3\` grayscale sensor patch where brighter light produces higher numbers:

| Coordinate \`(row, col)\` | Raw Light (0.0–1.0) | 8-bit Quantized (\`round(v × 255)\`) | Visual Appearance |
| --- | --- | --- | --- |
| \`(0, 0)\` | \`0.00\` | \`0\` | Pure black |
| \`(0, 1)\` | \`0.50\` | \`128\` | Mid-gray |
| \`(0, 2)\` | \`1.00\` | \`255\` | Pure white |
| \`(1, 0)\` | \`0.20\` | \`51\` | Dark gray |
| \`(1, 1)\` | \`0.80\` | \`204\` | Light gray |
| \`(1, 2)\` | \`0.60\` | \`153\` | Medium-light gray |

- **Mean intensity:** \`(0 + 128 + 255 + 51 + 204 + 153) / 6 = 791 / 6 ≈ 131.83\`
- **Uncompressed \`uint8\` size:** \`2 × 3 × 1 × 1 byte = 6 bytes\`
- **Same patch as \`float32\` RGB:** \`2 × 3 × 3 × 4 bytes = 72 bytes\` (\`12×\` larger!)

---

### 4. Image Format & Dtype Comparison

| Format / Dtype | Exact Pixel Values? | Supports Transparency (Alpha)? | Best For |
| --- | --- | --- | --- |
| **PNG** | Yes (lossless) | Yes (RGBA) | Masks, screenshots, diagrams |
| **JPEG** | No (lossy DCT) | No | Natural photographs, web delivery |
| **TIFF or 16-bit PNG** | PNG is lossless. TIFF depends on its compression settings. | Supported for suitable modes | High precision image storage |
| **NumPy \`uint8\`** | Exact integers \`0–255\` | Via 4th channel | Fast I/O and display |
| **Float32 array** | Finite precision real approximations | Alpha can occupy an additional channel | Model inputs and activations |

---

### 5. Complete Python & NumPy Implementation

\`\`\`python
import numpy as np

# Build the 2x3 grayscale image from our worked table
img_u8 = np.array([
    [0, 128, 255],
    [51, 204, 153],
], dtype=np.uint8)

# Normalize to float32 in [0.0, 1.0] for ML pipelines
img_f32 = img_u8.astype(np.float32) / 255.0

print("Shape (H, W):", img_u8.shape)
print("Dtype & bytes (uint8):", img_u8.dtype, img_u8.nbytes)
print("Dtype & bytes (float32):", img_f32.dtype, img_f32.nbytes)
print("Top-right pixel img[0, 2]:", img_u8[0, 2])
print("Mean intensity (0-255):", round(float(img_u8.mean()), 2))
print("Mean normalized (0-1):", round(float(img_f32.mean()), 4))
# Output:
# Shape (H, W): (2, 3)
# Dtype & bytes (uint8): uint8 6
# Dtype & bytes (float32): float32 24
# Top-right pixel img[0, 2]: 255
# Mean intensity (0-255): 131.83
# Mean normalized (0-1): 0.517
\`\`\`

---

### 6. Common Mistakes (Wrong vs. Right)

\`\`\`python
import numpy as np

img = np.array([[200, 250]], dtype=np.uint8)

# WRONG: uint8 arithmetic wraps around modulo 256 (overflow!)
bright_wrong = img + 30
print("Overflowed uint8:", bright_wrong)   # [[230  24]]  <-- 250 + 30 wrapped to 24!

# RIGHT: cast to int16/float32, add, clip to [0, 255], then cast back
bright_right = np.clip(img.astype(np.int16) + 30, 0, 255).astype(np.uint8)
print("Safe clipped:", bright_right)       # [[230 255]]
\`\`\`

> [!WARNING]
> In this NumPy example, uint8 array arithmetic wraps modulo 256. Thus −2 becomes 254 and 280 becomes 24. Convert to a wider signed type before arithmetic when you want to preserve the intermediate result.

---

### 7. Advantages, Limitations & Real-World Applications

| Advantages of Digital Grid Representation | Limitations |
| --- | --- |
| Directly compatible with vectorized matrix & GPU operations | Finite sampling causes aliasing (jagged edges / Moiré patterns) |
| Exact, reproducible pixel manipulation and storage | High-resolution video requires massive bandwidth and VRAM |
| Unified format across cameras, scanners, and synthetic renders | Sensitive to lighting, viewpoint, and quantization banding |

**Real-world uses:** Smartphone computational photography, medical MRI/CT analysis, autonomous vehicle perception, industrial defect inspection, and satellite crop monitoring.

---

### 8. Quick Interview & Revision Q&A

:::qa What is the difference between sampling and quantization in digital imaging?
**Sampling** discretizes the continuous 2D spatial coordinates into a fixed grid of pixels (\`H × W\`). **Quantization** discretizes the continuous brightness at each pixel into a finite number of bit-depth levels (such as \`0–255\` for 8-bit images).
:::

:::qa Why do deep learning models convert \`uint8\` images to \`float32\` before training?
Floating-point inputs support fractional normalization and arithmetic with model weights. Training usually differentiates the loss with respect to those weights. The original pixel array can remain integer until preprocessing.
:::

:::qa Why should segmentation masks be stored as PNG instead of JPEG?
JPEG uses lossy compression that blends neighboring pixel values. If class \`1\` is road and class \`2\` is car, JPEG ringing along the boundary invents fake intermediate values or corrupts integer class labels.
:::
`,

  "cv-01": `
## Pixels, Color and Channels — Complete Guide

A decoded RGB image typically has three channel values at each pixel. It can be stored as three planes or as RGB triplets. Indexed color images use a different representation, with a palette mapping each index to a color.

> [!NOTE]
> Think of an RGB image as three transparent grayscale slides—one for Red, one for Green, and one for Blue—aligned on top of each other. Pure yellow \`(255, 255, 0)\` has high Red, high Green, and zero Blue.

---

### 1. Color Spaces & Channel Layouts

| Color Space | Channels | Key Equations / Meaning | When to Use |
| --- | --- | --- | --- |
| **RGB** | Red, green and blue | The examples use 8 bits per channel | Common for displays and RGB-trained models |
| **BGR** | Blue, Green, Red | Reversed RGB channel order | OpenCV (\`cv2.imread\`) default |
| **Grayscale** | One channel | A common luma approximation is \`0.299R + 0.587G + 0.114B\` | Edge detection and OCR |
| **HSV** | Hue, Saturation, Value | Separates color angle (\`H\`) from brightness (\`V\`) | Color thresholding under varying shadows |
| **RGBA** | Red, Green, Blue, Alpha | \`Alpha\` controls opacity (\`0\` transparent → \`255\` opaque) | UI compositing, cutout overlays |

#### Memory Layout Conventions: HWC vs. CHW
- **Channels last \`(H,W,C)\`** is common for NumPy image arrays, OpenCV and TensorFlow. Adjacent values along the channel axis need not be contiguous in a strided view.
- **Channels-First (\`C, H, W\`):** Used by PyTorch (\`torchvision\`) and ONNX CNNs, often batched as \`(N, C, H, W)\`.

---

### 2. Core Rules for Channel Handling

| Rule | Why It Matters | How to Verify |
| --- | --- | --- |
| **Luma and luminance** | The illustrated luma weights operate on encoded channel values | Physical relative luminance requires linear-light values and coefficients appropriate to the color space |
| **Color order** | OpenCV commonly decodes BGR. Check the next operation’s contract. | Swap channels once when converting BGR to RGB |
| **Transpose, never reshape, HWC ↔ CHW** | \`reshape\` scrambles spatial rows across channels | Use \`np.transpose(img, (2, 0, 1))\` or \`tensor.permute(2, 0, 1)\` |
| **Preprocessing** | Different models expect different normalization | Check the transforms supplied for the specific pretrained weights |

---

### 3. Computing a weighted grayscale value

Compute perceptual grayscale \`Y = 0.299R + 0.587G + 0.114B\` vs. naive average \`(R+G+B)/3\` for four pixels:

| Pixel color | RGB | Weighted luma | Simple average | Difference |
| --- | --- | --- | --- | --- |
| Pure Red | \`(255, 0, 0)\` | \`0.299 × 255 = 76.2\` | \`85.0\` | \`-8.8\` |
| Pure Green | \`(0, 255, 0)\` | \`0.587 × 255 = 149.7\` | \`85.0\` | \`+64.7\` |
| Pure Blue | \`(0, 0, 255)\` | \`0.114 × 255 = 29.1\` | \`85.0\` | \`-55.9\` |
| Warm Orange | \`(200, 100, 50)\` | \`59.8 + 58.7 + 5.7 = 124.2\` | \`116.7\` | \`+7.5\` |

The green value contributes about 5.15 times as much as the blue value in this formula. This coefficient ratio does not tell us how many times brighter a person perceives one color to be.

---

### 4. RGB vs. HSV Under Lighting Changes

| Scenario | RGB Behavior | HSV Behavior |
| --- | --- | --- |
| Uniform dimming | RGB channels decrease proportionally | Ideal proportional scaling preserves hue. Real shadows can change color. |
| Glare | RGB values approach white | Hue becomes unstable as saturation approaches zero |
| Deep CNN input | Preferred (CNNs learn color invariances directly) | Rarely needed except for classical color tracking |

---

### 5. Complete Python, NumPy & PyTorch Implementation

\`\`\`python
import numpy as np
import torch

# Create a 2x2 RGB image (H=2, W=2, C=3)
rgb_hwc = np.array([
    [[255, 0, 0],     [0, 255, 0]],     # Red, Green
    [[0, 0, 255],     [200, 100, 50]],  # Blue, Orange
], dtype=np.uint8)

# 1. Perceptual grayscale using Rec. 601 weights
weights = np.array([0.299, 0.587, 0.114], dtype=np.float32)
gray = np.tensordot(rgb_hwc.astype(np.float32), weights, axes=([-1], [0]))

# 2. Convert HWC uint8 -> CHW float32 tensor in [0, 1] for PyTorch
chw_tensor = torch.from_numpy(rgb_hwc).permute(2, 0, 1).float() / 255.0

# 3. Swap RGB <-> BGR (equivalent to cv2.COLOR_RGB2BGR)
bgr_hwc = rgb_hwc[:, :, ::-1].copy()

print("Grayscale values:\\n", np.round(gray, 1))
print("PyTorch CHW shape:", tuple(chw_tensor.shape))
print("Orange pixel in BGR:", bgr_hwc[1, 1].tolist())
# Output:
# Grayscale values:
#  [[ 76.2 149.7]
#   [ 29.1 124.2]]
# PyTorch CHW shape: (3, 2, 2)
# Orange pixel in BGR: [50, 100, 200]
\`\`\`

---

### 6. Common Mistakes (Wrong vs. Right)

\`\`\`python
import numpy as np

hwc = np.arange(2 * 3 * 3).reshape(2, 3, 3)  # H=2, W=3, C=3

# WRONG: reshape destroys spatial alignment by mixing pixels across channels!
bad_chw = hwc.reshape(3, 2, 3)

# RIGHT: transpose/permute moves the channel axis while keeping each (y, x) intact
good_chw = np.transpose(hwc, (2, 0, 1))

print("Top-left pixel RGB original:", hwc[0, 0].tolist())
print("Top-left pixel via reshape: ", bad_chw[:, 0, 0].tolist())   # WRONG!
print("Top-left pixel via transpose:", good_chw[:, 0, 0].tolist()) # Matches [0, 1, 2]
\`\`\`

> [!TIP]
> Default color loading with cv2.imread generally produces BGR. Convert to RGB for Matplotlib or a model trained with RGB inputs. Check the expected layout first. PyTorch tensors do not impose a color convention.

---

### 7. Advantages, Limitations & Real-World Applications

| Advantages of Multi-Channel Color | Limitations |
| --- | --- |
| Color helps distinguish otherwise similar objects | At equal precision RGB has three times the input values of grayscale. Runtime depends on the model. |
| Decoupled spaces like HSV/Lab simplify lighting-robust rules | Channel ordering bugs (RGB vs. BGR, HWC vs. CHW) fail silently |
| Extensible to extra bands (depth RGB-D, thermal, multispectral) | Color shifts across camera sensors require white-balance calibration |

**Real-world uses:** Traffic-light state recognition, agricultural NDVI multispectral imaging (RGB + Near-Infrared), lane-line filtering in HSV, and RGB-D robotics grasping.

---

### 8. Quick Interview & Revision Q&A

:::qa Why does grayscale conversion weight Green at \`0.587\` and Blue at only \`0.114\`?
The Rec. 601 luma coefficients give green more weight than blue. These weights are specific to the conversion convention. Other standards use different coefficients.
:::

:::qa What happens if you call \`.reshape(3, H, W)\` instead of \`.permute(2, 0, 1)\` on an \`(H, W, 3)\` image?
\`reshape\` reads flat memory linearly without reordering axes, splitting each pixel's R, G, B bytes into neighboring spatial positions and producing a garbled, striped image.
:::

:::qa Why is HSV preferred over RGB for simple color-based object tracking?
Hue can stay stable under proportional brightness changes. Low saturation, clipping and colored illumination can make hue unreliable. Test the ranges under realistic lighting.
:::
`,

  "cv-02": `
## Cropping and Resizing — Complete Guide

Before an image enters a vision model or batch tensor, it almost always undergoes **spatial geometry transforms**: **cropping** selects a rectangular subregion of interest, while **resizing** changes the image's pixel grid to a target \`(H_out, W_out)\` resolution.

> [!NOTE]
> Stacking images into a single dense tensor requires equal dimensions. You can crop, resize or pad to fit. Some detection APIs also accept lists of differently sized images.

---

### 1. Cropping & Resizing Methods

#### Cropping Formula
For shape \`(H,W,C)\`, assume integer bounds \`0 ≤ y1 < y2 ≤ H\` and \`0 ≤ x1 < x2 ≤ W\`. NumPy excludes the upper bounds and basic slicing usually shares storage.
\`\`\`text
crop = img[y1:y2, x1:x2]      # Output shape: (y2 - y1, x2 - x1, C)
\`\`\`

#### Common Resizing Interpolation Algorithms

| Method | How Each Output Pixel Is Computed | Visual Quality | Speed | Best For |
| --- | --- | --- | --- | --- |
| **Nearest-Neighbor** | Copies closest source pixel | Blocky / pixelated | Fastest | **Segmentation masks** (preserves exact integer class IDs!) |
| **Bilinear** | Weighted average of \`2 × 2\` nearest pixels | Smooth, slight blur | Fast | Real-time RGB resizing, standard CNN pipelines |
| **Bicubic** | Weighted average of \`4 × 4\` neighborhood | Sharper edges, mild ringing | Medium | High-quality upscaling, photo thumbnails |
| **Area** | Combines source pixels according to covered area | Useful for shrinking | Implementation dependent | Downsampling |
| **Lanczos** | Windowed sinc filter | Preserves detail but can ring | Implementation dependent | High-quality resampling |

---

### 2. Aspect Ratio & Coordinate Rules

| Strategy | Preserves Aspect Ratio? | Loses Content? | Typical Use Case |
| --- | --- | --- | --- |
| **Direct Stretch (Warp)** | No (distorts shapes) | No | Simple classification when train & test match |
| **Resize Short Side + Center Crop** | Yes | Yes (edges trimmed) | ImageNet classification (\`Resize(256) → CenterCrop(224)\`) |
| **Letterbox (Pad to Square)** | Yes | No (adds border bars) | **Object detection** (YOLO) so boxes aren't clipped or warped |

For continuous bounding-box edges measured from the outer image boundary, a direct stretch uses the scales below. Subtract any crop origin before scaling and add padding offsets afterward. Mapping pixel centers for interpolation can use different conventions.
\`\`\`text
x_new = x_old * (W_out / W_in)
y_new = y_old * (H_out / H_in)
\`\`\`

---

### 3. Worked Calculation: Bilinear Interpolation

Suppose we have a \`2 × 2\` grayscale patch with values at integer coordinates:
\`(0, 0) = 10\`, \`(0, 1) = 30\`, \`(1, 0) = 50\`, \`(1, 1) = 90\`.
We want the interpolated pixel at fractional coordinate \`(y = 0.5, x = 0.25)\`:

| Step | Formula | Calculation | Result |
| --- | --- | --- | --- |
| 1. Top row (\`y=0\`) at \`x=0.25\` | \`(1 - 0.25) × 10 + 0.25 × 30\` | \`7.5 + 7.5\` | \`15.0\` |
| 2. Bottom row (\`y=1\`) at \`x=0.25\` | \`(1 - 0.25) × 50 + 0.25 × 90\` | \`37.5 + 22.5\` | \`60.0\` |
| 3. Vertical blend at \`y=0.5\` | \`(1 - 0.5) × 15.0 + 0.5 × 60.0\` | \`7.5 + 30.0\` | **\`37.5\`** |

Blend each row horizontally, then blend the two answers vertically. The 3×3 example below uses the same patch but samples \`x = 0, 0.5, 1\`. Its center is 45. To reproduce 37.5 at \`x = 0.25\`, use five output columns with aligned corners.

---

### 4. Choosing Resize + Crop in Practice

| Task | Image Interpolation | Label / Annotation Update |
| --- | --- | --- |
| Image classification | Bilinear or bicubic | Retain the class only if its evidence survives the crop |
| **Object Detection** | Bilinear (with letterbox padding) | Scale & shift bounding boxes \`(x1, y1, x2, y2)\` |
| **Semantic Segmentation** | Bilinear for RGB image | **Nearest-neighbor** for mask so class \`1\` and \`3\` never average to \`2\`! |

---

### 5. Complete Python & PyTorch Implementation

\`\`\`python
import numpy as np
import torch
import torch.nn.functional as F

# 1. Center crop a (H=6, W=8) grayscale image to (4, 4)
img = np.arange(48, dtype=np.float32).reshape(6, 8)
H, W = img.shape
crop_h, crop_w = 4, 4
y1 = (H - crop_h) // 2
x1 = (W - crop_w) // 2
cropped = img[y1:y1 + crop_h, x1:x1 + crop_w]

# 2. Bilinear resize of a 2x2 patch to 3x3 using PyTorch (expects NCHW)
patch = torch.tensor([[[[10.0, 30.0],
                        [50.0, 90.0]]]])  # shape (1, 1, 2, 2)
resized_bilinear = F.interpolate(patch, size=(3, 3), mode="bilinear", align_corners=True)
resized_nearest = F.interpolate(patch, size=(3, 3), mode="nearest")
wide = F.interpolate(patch, size=(3, 5), mode="bilinear", align_corners=True)
assert wide[0, 0, 1, 1].item() == 37.5

print("Cropped shape:", cropped.shape, "| top-left value:", cropped[0, 0])
print("Bilinear 3x3:\\n", resized_bilinear[0, 0].numpy())
print("Nearest 3x3:\\n", resized_nearest[0, 0].numpy())
# Output:
# Cropped shape: (4, 4) | top-left value: 10.0
# Bilinear 3x3:
#  [[10. 20. 30.]
#   [30. 45. 60.]
#   [50. 70. 90.]]
# Nearest 3x3:
#  [[10. 10. 30.]
#   [10. 10. 30.]
#   [50. 50. 90.]]
\`\`\`

---

### 6. Common Mistakes (Wrong vs. Right)

\`\`\`python
import torch
import torch.nn.functional as F

# Mask with class IDs: 0 = background, 1 = road, 2 = car
mask = torch.tensor([[[[0.0, 2.0],
                       [0.0, 2.0]]]])

# WRONG: bilinear interpolation invents fake class 1 ("road") between 0 and 2!
bad_mask = F.interpolate(mask, size=(2, 3), mode="bilinear", align_corners=True)
print("Corrupted mask:", bad_mask[0, 0].tolist())   # [[0.0, 1.0, 2.0], [0.0, 1.0, 2.0]]

# RIGHT: use nearest-neighbor for integer class masks
good_mask = F.interpolate(mask, size=(2, 3), mode="nearest")
print("Valid mask:    ", good_mask[0, 0].tolist())  # [[0.0, 0.0, 2.0], [0.0, 0.0, 2.0]]
\`\`\`

> [!WARNING]
> Always check library argument order! \`cv2.resize(img, (width, height))\` takes \`(W, H)\`, whereas \`torch.nn.functional.interpolate(..., size=(height, width))\` and NumPy slicing \`img[y1:y2, x1:x2]\` take \`(H, W)\`.

---

### 7. Advantages, Limitations & Real-World Applications

| Advantages of Cropping & Resizing | Limitations |
| --- | --- |
| Enables uniform mini-batches and predictable GPU memory | Aggressive downscaling erases small objects (distant pedestrians, tiny defects) |
| Random cropping acts as a strong data augmentation | Non-uniform stretching distorts geometry (circles become ovals) |
| Letterboxing preserves exact aspect ratio for detection | Padding pixels add wasted compute without new visual information |

**Real-world uses:** ImageNet data augmentation (\`RandomResizedCrop\`), YOLO letterbox preprocessing, high-resolution tiled satellite/pathology inference, and face alignment crops before recognition.

---

### 8. Quick Interview & Revision Q&A

:::qa Why must you use nearest-neighbor interpolation when resizing a segmentation mask?
Bilinear or bicubic interpolation blends neighboring pixel values. Between class \`0\` and class \`2\`, it produces \`1\`—a completely different class that did not exist in the ground truth!
:::

:::qa Why do object detectors prefer letterbox resizing over center cropping?
Center cropping can slice off objects near the edges of the frame, whereas letterboxing scales the full image proportionally and pads the remaining border so every object stays visible and undistorted.
:::

:::qa What happens to small objects when you resize a \`1920 × 1080\` image down to \`224 × 224\`?
Direct resizing shrinks a 20 × 20 object to roughly 2 × 4 pixels. Recognition can become harder. Evaluate higher resolutions or tiled crops on small-object recall.
:::
`,

  "cv-03": `
## Smoothing and Noise — Complete Guide

Real camera images are never perfectly clean: low-light sensors introduce random brightness fluctuations called **noise**. **Image smoothing** (low-pass spatial filtering) reduces noise by replacing each pixel with a summary of its local neighborhood.

> [!NOTE]
> Smoothing trades **sharpness for cleanliness**. A small kernel removes random sensor speckles while keeping shapes recognizable; an oversized kernel blurs fine edges and textures away.

---

### 1. Common Noise Models & Smoothing Filters

#### Noise Types
- **Gaussian noise** models additive fluctuations with a normal distribution. A real low-light image can also contain signal-dependent photon noise.
- **Salt-and-Pepper (Impulse) Noise:** Random pixels flipped to pure black (\`0\`) or pure white (\`255\`) from dead sensor cells or transmission bit errors.

#### Smoothing Filters

| Filter | Mathematical Operation | Linear? | Best Noise Type | Edge Preservation |
| --- | --- | --- | --- | --- |
| **Box (Mean) Filter** | Equal average of \`k × k\` neighbors | Yes | Mild Gaussian | Poor (blurs edges evenly) |
| **Gaussian Blur** | Distance-weighted average using \`G(x,y) ∝ exp(-(x²+y²)/(2σ²))\` | Yes | **Gaussian noise** | Moderate (smoother than box) |
| **Median Filter** | Middle sorted value in \`k × k\` window | **No** | **Salt-and-pepper** | **High** (ignores extreme spikes) |
| **Bilateral Filter** | Weights by both spatial distance AND intensity similarity | No | Gaussian noise | **Very High** (smooths flats, preserves sharp edges) |

---

### 2. Core Rules of Spatial Filtering

| Rule | Why It Matters | Practical Setting |
| --- | --- | --- |
| **Unit-sum smoothing kernel** | Preserves a constant patch when padding also preserves it | Divide a box kernel by its area or the illustrated binomial kernel by 16 |
| **Odd kernel sizes (\`3×3, 5×5, 7×7\`)** | Guarantees a single exact center pixel | Avoid even kernels unless using shifted alignment |
| **Explicit border padding** | Neighborhoods at edges extend outside the image | \`reflect\` or \`replicate\` padding avoids dark borders caused by zero-padding |
| **Smoothing before derivatives** | Derivatives amplify some high-frequency noise | Choose blur strength that preserves fine edges |

---

### 3. Worked Calculation: Box vs. Gaussian vs. Median on a Noisy Patch

Suppose a \`3 × 3\` neighborhood has a constant gray background (\`100\`) corrupted by one white "salt" pixel (\`255\`) at the center:

\`\`\`text
Patch:
[100, 100, 100]
[100, 255, 100]
[100, 100, 100]
\`\`\`

| Filter | Kernel / Rule | Computation | New Center Pixel | Noise Removed? |
| --- | --- | --- | --- | --- |
| **3×3 Box Filter** | All weights \`1/9\` | \`(8 × 100 + 255) / 9 = 1055 / 9\` | **\`117.2\`** | Partial (smears spike) |
| **3×3 Gaussian** | \`[[1,2,1],[2,4,2],[1,2,1]] / 16\` | \`(12 × 100 + 4 × 255) / 16 = 2220 / 16\` | **\`138.8\`** | Weak (high center weight!) |
| **3×3 Median** | Sort 9 values, take index 4 | \`[100,100,100,100,100,100,100,100,255][4]\` | **\`100.0\`** | **Exact 100% removal!** |

The median recovers 100 here because eight of nine values are identical. On thin lines or mixed textures it can remove real detail.

---

### 4. Measuring Denoising Quality (PSNR)

To compare denoised output \`Î\` against a clean reference \`I\` (for 8-bit images where \`MAX = 255\`):
\`\`\`text
MSE  = mean((I - Î)²)
PSNR = 10 * log10(MAX² / MSE)    # Measured in decibels (dB); higher is better
\`\`\`

| PSNR for \`MAX = 255\` | Interpretation for the same clean reference |
| --- | --- |
| 20 dB | Root mean squared error is 25.5 intensity units |
| 30 dB | Root mean squared error is about 8.06 |
| 40 dB | Root mean squared error is 2.55 |
| Infinite | Zero mean squared error. For nonzero error, similar PSNR can hide different visual artifacts. |

---

### 5. Complete Python & NumPy Implementation

\`\`\`python
import numpy as np

# 5x5 flat gray image with one salt-and-pepper spike at (2, 2)
clean = np.full((5, 5), 100.0, dtype=np.float32)
noisy = clean.copy()
noisy[2, 2] = 255.0

def apply_3x3(img, mode="box"):
    padded = np.pad(img, 1, mode="edge")
    if mode not in {"box", "gaussian", "median"}:
        raise ValueError("Unknown filter")
    out = np.zeros_like(img, dtype=np.float32)
    gauss = np.array([[1, 2, 1], [2, 4, 2], [1, 2, 1]], dtype=np.float32) / 16.0
    for r in range(img.shape[0]):
        for c in range(img.shape[1]):
            patch = padded[r:r+3, c:c+3]
            if mode == "box":
                out[r, c] = patch.mean()
            elif mode == "gaussian":
                out[r, c] = np.sum(patch * gauss)
            elif mode == "median":
                out[r, c] = np.median(patch)
    return out

for m in ["box", "gaussian", "median"]:
    res = apply_3x3(noisy, m)
    mse = float(np.mean((clean - res) ** 2))
    print(f"{m:8s} -> center={res[2, 2]:5.1f} | MSE={mse:6.2f}")
# Output:
# box      -> center=117.2 | MSE=106.78
# gaussian -> center=138.8 | MSE=135.14
# median   -> center=100.0 | MSE=  0.00
\`\`\`

---

### 6. Common Mistakes (Wrong vs. Right)

\`\`\`python
import numpy as np

# WRONG: unnormalized integer Gaussian kernel blows up brightness by 16x!
bad_kernel = np.array([[1, 2, 1], [2, 4, 2], [1, 2, 1]], dtype=np.float32)
# A constant patch of 100 produces 1600 before any clipping.

# RIGHT: normalize so kernel weights sum to 1.0
good_kernel = bad_kernel / bad_kernel.sum()
print("Kernel sum:", good_kernel.sum())  # 1.0
\`\`\`

> [!TIP]
> A 2D Gaussian filter is **separable**: convolving with a \`k × k\` Gaussian costs \`k²\` multiplications per pixel, but running a \`1 × k\` horizontal pass followed by a \`k × 1\` vertical pass produces the **exact same result** in only \`2k\` multiplications!

---

### 7. Advantages, Limitations & Real-World Applications

| Advantages of Spatial Smoothing | Limitations |
| --- | --- |
| Dramatically reduces false positives in edge and keypoint detectors | Blurs fine textures, thin lines, and small text |
| Simple, deterministic, and fast (especially separable Gaussian) | Linear filters cannot distinguish true high-contrast edges from noise |
| Works without labeled training data | Large kernels (\`k ≥ 11\`) can merge neighboring objects |

**Real-world uses:** Preprocessing before Canny edge detection, low-light smartphone night-mode denoising, ultrasound speckle reduction (median/bilateral), and privacy face blurring.

---

### 8. Quick Interview & Revision Q&A

:::qa Why is a Gaussian blur usually preferred over a Box filter?
A box filter weights every position in its window equally. A Gaussian gives nearby positions more weight and falls off smoothly. Compare both on the details and noise you need to preserve.
:::

:::qa Why does a Median filter defeat Salt-and-Pepper noise so well?
Sorting puts isolated extreme values near the ends. With a majority of identical clean pixels the median recovers that constant. With varied clean values even a single corrupted pixel can move the median.
:::

:::qa What makes a Bilateral filter preserve edges while still smoothing flat regions?
It multiplies two weights for each neighbor: a **spatial Gaussian** (closer pixels weigh more) and a **range Gaussian** (pixels with similar intensity weigh more). Across a sharp edge, intensity differs strongly, so the weight drops near zero and the edge does not blur.
:::
`,

  "cv-04": `
## Edges and Directional Filters — Complete Guide

An **edge** is a location in an image where pixel intensity changes sharply—typically marking the boundary between an object and its background, a shadow, or a surface crease. **Directional filters** detect edges by approximating **spatial derivatives** (gradients) horizontally and vertically.

> [!NOTE]
> Smoothing averages neighboring pixels (weights sum to \`1\`). Edge detection **subtracts** opposite sides of a neighborhood (weights sum to \`0\`), so flat constant regions output **\`0\`** while sharp transitions produce strong positive or negative spikes.

---

### 1. Classic Edge Detection Kernels & Equations

#### Sobel Operators (Smoothing + Derivative Combined)
\`\`\`text
Gx (detects vertical edges):      Gy (detects horizontal edges):
[-1,  0, +1]                      [-1, -2, -1]
[-2,  0, +2]                      [ 0,  0,  0]
[-1,  0, +1]                      [+1, +2, +1]
\`\`\`

#### Gradient Magnitude & Orientation
\`\`\`text
Magnitude:  G = √(Gx² + Gy²)       (fast approximation: |Gx| + |Gy|)
Angle:      θ = atan2(Gy, Gx)      (direction perpendicular to the edge)
\`\`\`

| Filter | Kernel Sum | Detects | Noise Sensitivity |
| --- | --- | --- | --- |
| **Simple Difference** \`[-1, 0, +1]\` | \`0\` | 1D horizontal change | High |
| **Prewitt** | \`0\` | Vertical & horizontal edges | Moderate |
| **Sobel** | \`0\` | Vertical & horizontal edges (weighted center) | Lower (built-in 1D smoothing) |
| **Laplacian** \`[[0,1,0],[1,-4,1],[0,1,0]]\` | \`0\` | Second derivative (all directions at once) | Very High (use LoG: Gaussian first) |

---

### 2. The Canny Edge Detection Pipeline (4 Stages)

| Stage | Operation | Purpose |
| --- | --- | --- |
| **1. Gaussian Blur** | Convolve with Gaussian kernel | Suppress sensor noise before taking derivatives |
| **2. Sobel Gradients** | Compute \`Gx, Gy, G, θ\` | Find edge strength and direction at every pixel |
| **3. Non-Maximum Suppression (NMS)** | Keep pixel only if it is the local peak along \`θ\` | Thin thick blurry ridges into **1-pixel-wide** crisp edges |
| **4. Hysteresis Thresholding** | Use \`T_high\` (strong) and \`T_low\` (weak) | Keep weak edges **only** if connected to a strong edge |

---

### 3. Worked Calculation: Sobel Vertical Edge Response

Apply \`Gx\` centered on pixel \`(1, 1)\` of a \`3 × 3\` patch that transitions from dark (\`10\`) on the left to bright (\`110\`) on the right:

\`\`\`text
Patch:                Sobel Gx:
[10,  10, 110]        [-1, 0, +1]
[10,  10, 110]   *    [-2, 0, +2]
[10,  10, 110]        [-1, 0, +1]
\`\`\`

| Row | Left Column (\`× -w\`) | Center (\`× 0\`) | Right Column (\`× +w\`) | Row Sum |
| --- | --- | --- | --- | --- |
| Top | \`10 × (-1) = -10\` | \`0\` | \`110 × (+1) = +110\` | \`+100\` |
| Middle | \`10 × (-2) = -20\` | \`0\` | \`110 × (+2) = +220\` | \`+200\` |
| Bottom | \`10 × (-1) = -10\` | \`0\` | \`110 × (+1) = +110\` | \`+100\` |
| **Total \`Gx\`** | — | — | — | **\`+400\`** |

Meanwhile, \`Gy\` multiplies top (\`-1,-2,-1\`) and bottom (\`+1,+2,+1\`) on identical rows, yielding **\`Gy = 0\`**. Thus:
- **Magnitude:** \`G = √(400² + 0²) = 400\`
- **Direction:** \`θ = atan2(0, 400) = 0°\` (gradient points right; the edge runs **vertically**!).

---

### 4. Signed Gradients vs. Unsigned Magnitude

| Quantity | Range | Preserves Dark→Light vs. Light→Dark? | Best For |
| --- | --- | --- | --- |
| **Signed \`Gx\`** | \`[-1020, +1020]\` for 8-bit | **Yes** (\`+\` dark→light, \`-\` light→dark) | Surface normals, stereo, learned CNN filters |
| **Magnitude** | Nonnegative. \`1020√2\` is a loose upper bound from the individual component limits. | No | Edge strength |

---

### 5. Complete Python & NumPy Implementation

\`\`\`python
import numpy as np

# 5x5 image: left 2 cols dark (10), right 3 cols bright (110) -> vertical edge
img = np.full((5, 5), 10.0, dtype=np.float32)
img[:, 2:] = 110.0

sobel_x = np.array([[-1, 0, 1], [-2, 0, 2], [-1, 0, 1]], dtype=np.float32)
sobel_y = sobel_x.T

# Compute valid 3x3 Sobel responses on interior pixels
gx = np.zeros((3, 3), dtype=np.float32)
gy = np.zeros((3, 3), dtype=np.float32)
for r in range(3):
    for c in range(3):
        patch = img[r:r+3, c:c+3]
        gx[r, c] = np.sum(patch * sobel_x)
        gy[r, c] = np.sum(patch * sobel_y)

mag = np.hypot(gx, gy)
print("Gx (interior 3x3):\\n", gx)
print("Gy (interior 3x3):\\n", gy)
print("Max gradient magnitude:", float(mag.max()))
# Output:
# Gx (interior 3x3):
#  [[400. 400.   0.]
#   [400. 400.   0.]
#   [400. 400.   0.]]
# Gy (interior 3x3):
#  [[0. 0. 0.]
#   [0. 0. 0.]
#   [0. 0. 0.]]
# Max gradient magnitude: 400.0
\`\`\`

---

### 6. Common Mistakes (Wrong vs. Right)

\`\`\`python
import numpy as np

# Suppose an edge goes from bright (200) to dark (20) -> Gx = -720
gx_signed = np.array([-720.0, 0.0, 720.0])

# WRONG: casting signed gradients directly to uint8 destroys negative edges!
# (or clipping at 0 erases all bright-to-dark transitions)
bad = np.clip(gx_signed, 0, 255).astype(np.uint8)
print("Lost negative edge:", bad.tolist())        # [0, 0, 255]

# RIGHT: take absolute value (or magnitude) and scale cleanly for display
good = np.clip(np.abs(gx_signed) / 4.0, 0, 255).astype(np.uint8)
print("Both edges kept:   ", good.tolist())       # [180, 0, 180]
\`\`\`

> [!WARNING]
> A signed Sobel response can be negative. Keep these components in a signed type and convert to floating point before squaring so that large values do not overflow int16. Scale only for display.

---

### 7. Advantages, Limitations & Real-World Applications

| Advantages of Handcrafted Edge Filters | Limitations |
| --- | --- |
| Zero training required; interpretable geometric output | Cannot tell object boundaries apart from shadows or wallpaper patterns |
| Extremely fast (\`O(H · W)\`), runs on microcontrollers | Thresholds (\`T_low\`, \`T_high\`) are brittle under changing lighting |
| Learned filters can resemble directional derivatives | Sensitive to blur and sensor noise |

**Real-world uses:** Document scanner page-border detection, autonomous lane-marking pipelines, industrial PCB trace inspection, and classical feature descriptors (HOG, SIFT).

---

### 8. Quick Interview & Revision Q&A

:::qa Why does \`Gx\` (horizontal derivative) detect **vertical** edges?
A vertical edge has a sharp intensity jump as you move **horizontally** from left to right. Therefore, subtracting the left column from the right column produces a large response along vertical boundaries.
:::

:::qa Why must edge-detection kernels sum to \`0\`?
If a region has constant intensity \`c\`, multiplying by a kernel whose weights sum to \`0\` yields \`c × 0 = 0\`. That guarantees uniform backgrounds produce zero edge response regardless of brightness.
:::

:::qa What is the role of the two thresholds in Canny hysteresis thresholding?
After non-maximum suppression, keep strong responses and follow chains of connected candidates above the low cutoff. A weak pixel can survive through a chain even when it is several pixels from the nearest strong response.
:::
`,

  "cv-05": `
## Convolutional Feature Maps — Complete Guide

A **2D Convolution layer** (\`Conv2d\`) generalizes fixed filters like Gaussian blur and Sobel edges by **learning the kernel weights directly from data**. Sliding a learned filter across an image produces a 2D activation grid called a **feature map**, showing *where* that visual pattern appears.

> [!NOTE]
> A convolution applies one set of weights throughout the image. With stride one, moving an interior patch moves its response. Boundaries and subsampling can change that relationship.

---

### 1. Output Spatial Size & Parameter Count Equations

Given input \`(C_in, H_in, W_in)\`, kernel size \`K\`, stride \`S\`, padding \`P\`, dilation \`D\` (default \`1\`), and \`C_out\` output filters:

\`\`\`text
H_out = floor((H_in + 2*P - D*(K - 1) - 1) / S) + 1
W_out = floor((W_in + 2*P - D*(K - 1) - 1) / S) + 1
\`\`\`
For standard dilation \`D = 1\`:
\`\`\`text
H_out = floor((H_in + 2*P - K) / S) + 1
\`\`\`

#### Parameter Count Formula
For one group, each output filter spans \`C_in\` channels. The formula below includes one bias per output channel. For G groups use \`C_in/G\` channels per filter.
\`\`\`text
Total Parameters = C_out * (C_in * K * K + 1)
\`\`\`

| Hyperparameter | Effect on Output Size | Typical Values | Purpose |
| --- | --- | --- | --- |
| **Kernel Size \`K\`** | Larger \`K\` shrinks valid output slightly | \`3×3\`, \`1×1\`, \`7×7\` | Controls local receptive field |
| Padding | With odd K, unit stride and dilation 1, \`P = (K−1)/2\` preserves size | 1 for a 3×3 filter | Controls border treatment |
| **Stride \`S\`** | Divides spatial dimensions by \`~S\` | \`1\` (dense), \`2\` (downsample) | Controls feature map resolution & compute |
| **Output Channels \`C_out\`** | Sets depth of output tensor | \`32, 64, 128, 256, 512\` | Number of distinct visual patterns learned |

---

### 2. Key Architectural Rules of Convolutions

| Concept | What It Means | Why It Matters |
| --- | --- | --- |
| **Multi-Channel Summation** | One filter spans **all** \`C_in\` input channels and sums them into **1** output channel | Output channel count depends on \`C_out\`, NOT \`C_in\` |
| **\`1 × 1\` Convolution** | Mixes information across channels at each \`(y, x)\` pixel | Cheaply reduces/expands channel depth (ResNet bottlenecks) |
| Receptive field | Two 3×3 layers with unit stride and dilation see a theoretical 5×5 region | At constant channel width C they use 18C² weights compared with 25C². A ReLU can be inserted between them. |
| Cross-correlation | PyTorch uses the kernel as stored | Flipping a fixed asymmetric kernel can change the answer. A learned layer could represent either orientation. |

---

### 3. Worked Calculation: \`4 × 4\` Input with \`3 × 3\` Kernel

Input \`X\` (\`1 × 4 × 4\`), kernel \`W\` (\`3 × 3\`), \`bias = 0\`, \`P = 0\`, \`S = 1\`:
Output size: \`floor((4 + 0 - 3) / 1) + 1 = 2 × 2\`.

\`\`\`text
Input X (4x4):           Kernel W (3x3):
[1, 2, 0, 1]             [1, 0, -1]
[0, 1, 2, 1]             [1, 0, -1]
[1, 0, 1, 2]             [1, 0, -1]
[2, 1, 0, 0]
\`\`\`

| Output Cell \`(r, c)\` | \`3×3\` Input Window | Left Col Sum \`(+1)\` | Right Col Sum \`(-1)\` | Output Value |
| --- | --- | --- | --- | --- |
| \`(0, 0)\` | rows \`0..2\`, cols \`0..2\` | \`1 + 0 + 1 = 2\` | \`0 + 2 + 1 = 3\` | \`2 - 3 = -1\` |
| \`(0, 1)\` | rows \`0..2\`, cols \`1..3\` | \`2 + 1 + 0 = 3\` | \`1 + 1 + 2 = 4\` | \`3 - 4 = -1\` |
| \`(1, 0)\` | rows \`1..3\`, cols \`0..2\` | \`0 + 1 + 2 = 3\` | \`2 + 1 + 0 = 3\` | \`3 - 3 = 0\` |
| \`(1, 1)\` | rows \`1..3\`, cols \`1..3\` | \`1 + 0 + 1 = 2\` | \`1 + 2 + 0 = 3\` | \`2 - 3 = -1\` |

The output values are \`−1, −1, 0, −1\`. ReLU sets all four to zero. Reversing this filter’s signs would make the three negative responses positive.

---

### 4. Convolution Variants Comparison

| Variant | Weight count excluding biases | Main use |
| --- | --- | --- |
| **Standard \`Conv2d\`** | \`C_out · C_in · K²\` | Full spatial + channel expressive power |
| Depthwise separable | \`C_in × K² + C_out × C_in\` for one filter per input channel plus pointwise mixing | Savings depend on channel count and kernel size |
| Dilated | Same weight count as a standard convolution | Extends the sampled region. Adjust padding to preserve size. |
| **Grouped Conv** | \`(C_out · C_in · K²) / G\` | Parallelizable, lower FLOPs (ResNeXt) |

---

### 5. Complete PyTorch Implementation

\`\`\`python
import torch
import torch.nn as nn

# Input batch: (N=1, C_in=1, H=4, W=4)
x = torch.tensor([[[[1., 2., 0., 1.],
                    [0., 1., 2., 1.],
                    [1., 0., 1., 2.],
                    [2., 1., 0., 0.]]]])

conv = nn.Conv2d(in_channels=1, out_channels=1, kernel_size=3, stride=1, padding=0, bias=False)
with torch.no_grad():
    conv.weight.copy_(torch.tensor([[[[1., 0., -1.],
                                      [1., 0., -1.],
                                      [1., 0., -1.]]]]))

feat_map = conv(x)
print("Output shape:", tuple(feat_map.shape))
print("Feature map:\\n", feat_map[0, 0].detach().numpy())

# Check parameter count for a real CNN layer: 3 RGB channels -> 64 filters, 3x3
real_conv = nn.Conv2d(3, 64, kernel_size=3, padding=1)
n_params = sum(p.numel() for p in real_conv.parameters())
print("Conv2d(3->64, k=3) params:", n_params)  # 64 * (3*3*3 + 1) = 1792
# Output:
# Output shape: (1, 1, 2, 2)
# Feature map:
#  [[-1. -1.]
#   [ 0. -1.]]
# Conv2d(3->64, k=3) params: 1792
\`\`\`

---

### 6. Common Mistakes (Wrong vs. Right)

\`\`\`python
import torch
import torch.nn as nn

conv = nn.Conv2d(in_channels=3, out_channels=16, kernel_size=3, padding=1)

# Conv2d accepts unbatched CHW or batched NCHW. An HWC image puts the wrong axis first.
# conv(torch.randn(224, 224, 3)) -> RuntimeError: expected 3 channels, got 224!

# RIGHT: use NCHW layout (batch, channels, height, width)
x = torch.randn(4, 3, 224, 224)
y = conv(x)
print("Valid output shape:", tuple(y.shape))  # (4, 16, 224, 224)
\`\`\`

> [!TIP]
> When designing a new layer immediately before standard BatchNorm, a per-channel bias is usually redundant because training subtracts the batch mean. Removing a bias from an already trained model may change inference if running statistics remain unchanged.

---

### 7. Advantages, Limitations & Real-World Applications

| Advantages of Convolutional Layers | Limitations |
| --- | --- |
| Massive parameter savings via weight sharing vs. dense layers | Fixed local receptive field struggles with long-range global context |
| Built-in translation equivariance fits natural image statistics | Not naturally rotation- or scale-invariant without augmentation |
| Hierarchical features emerge automatically (edges → parts → objects) | High-resolution feature maps consume large GPU activation memory |

**Real-world uses:** Backbone feature extractors (ResNet, ConvNeXt, EfficientNet) powering medical diagnosis, defect detection, OCR, face verification, and autonomous perception.

---

### 8. Quick Interview & Revision Q&A

:::qa How many parameters does \`nn.Conv2d(64, 128, kernel_size=3, bias=True)\` have?
Each of the \`128\` filters has shape \`64 × 3 × 3 = 576\` weights plus \`1\` bias, so \`128 × (576 + 1) = 73,856\` parameters—completely independent of input image height and width!
:::

:::qa Why does the input image size \`H × W\` NOT change the number of weights in a \`Conv2d\` layer?
Because the same small \`K × K\` kernel slides across every spatial position. Larger images produce larger feature maps and more FLOPs, but use the exact same kernel weights.
:::

:::qa What is the purpose of a \`1 × 1\` convolution?
It computes a learned linear combination across channels at every pixel independently—used to shrink channel count before expensive \`3 × 3\` convolutions, expand channels afterward, or map features to class logits.
:::
`,

  "cv-06": `
## Pooling and Image Classification — Complete Guide

**Pooling** summarizes neighborhoods in a feature map. Using a stride greater than one usually reduces spatial resolution and later computation. A small shift may leave a maximum unchanged, but moving it across a window boundary can change the output.

> [!NOTE]
> Think of a CNN classifier as a **spatial-to-semantic funnel**: early layers are tall and wide with few channels (high spatial detail, low semantics); deep layers are spatially tiny with many channels (low spatial detail, rich object semantics).

---

### 1. Pooling Types & Classification Head Equations

| Pooling Type | Operation on \`k × k\` Window | Learnable Params | Best For |
| --- | --- | --- | --- |
| **Max Pooling** | Takes maximum activation \`max(window)\` | \`0\` | Preserving strongest edge/part activations (classic CNNs) |
| **Average Pooling** | Takes arithmetic mean \`mean(window)\` | \`0\` | Smooth downsampling, gentle feature aggregation |
| **Global Average Pooling (GAP)** | Averages entire \`(H, W)\` map into **1 scalar per channel** | \`0\` | Replacing huge \`Flatten → Linear\` heads (ResNet, MobileNet) |
| **Strided convolution** | Learned \`Conv2d(stride=2)\` | For one group, \`C_out × C_in × K²\` weights plus \`C_out\` if bias is enabled | Learn how to downsample |

#### Softmax Probability Conversion
From raw class scores (**logits**) \`z = [z₁, ..., z_K]\`:
\`\`\`text
P(class = i) = exp(zᵢ) / Σⱼ exp(zⱼ)
\`\`\`
Cross-Entropy Loss for true class \`y\`:
\`\`\`text
Loss = -log(P(class = y))
\`\`\`

---

### 2. Why Global Average Pooling Replaced Giant Flattened Heads

| Head Design (on \`512 × 7 × 7\` map → \`1000\` classes) | Vector Size | Parameters in First Linear Layer | Input Size Flexible? |
| --- | --- | --- | --- |
| **\`Flatten → Linear(25088, 4096)\`** | \`25,088\` | \`102,764,544\` including bias | The linear layer requires 25,088 features. Earlier adaptive pooling can provide a fixed shape for different image sizes. |
| **\`GlobalAvgPool → Linear(512, 1000)\`** | \`512\` | \`513,000\` including bias | Yes, for feature maps with 512 channels and positive spatial dimensions supported by the network |

---

### 3. Worked Calculation: \`2 × 2\` Max Pool vs. Avg Pool vs. GAP

Given a \`4 × 4\` single-channel feature map with \`2 × 2\` pooling and \`stride = 2\`:

\`\`\`text
Feature Map (4x4):
[ 1,  3 |  2,  0 ]
[ 4,  2 |  1,  5 ]
--------+---------
[ 0,  1 |  6,  2 ]
[ 2,  1 |  3,  1 ]
\`\`\`

| Quadrant | Window Values | Max Pool (\`2×2, s=2\`) | Average Pool (\`2×2, s=2\`) |
| --- | --- | --- | --- |
| Top-Left | \`[1, 3, 4, 2]\` | **\`4\`** | \`10 / 4 = 2.50\` |
| Top-Right | \`[2, 0, 1, 5]\` | **\`5\`** | \`8 / 4 = 2.00\` |
| Bottom-Left | \`[0, 1, 2, 1]\` | **\`2\`** | \`4 / 4 = 1.00\` |
| Bottom-Right | \`[6, 2, 3, 1]\` | **\`6\`** | \`12 / 4 = 3.00\` |

- **Max Pool Output (\`2 × 2\`):** \`[[4, 5], [2, 6]]\`
- **Avg Pool Output (\`2 × 2\`):** \`[[2.5, 2.0], [1.0, 3.0]]\`
- **Global Average Pool (\`1 × 1\`):** \`(10 + 8 + 4 + 12) / 16 = 34 / 16 = 2.125\`

---

### 4. Classification Evaluation Metrics

| Metric | Meaning | When to Prioritize |
| --- | --- | --- |
| **Top-1 Accuracy** | True label is the single highest-scoring predicted class | Balanced multi-class datasets |
| **Top-5 Accuracy** | True label appears among the 5 highest-scoring classes | Large label spaces (ImageNet 1,000 classes) |
| **Macro F1** | Unweighted average of per-class F1 scores | Imbalanced datasets (rare defect classes) |
| **Expected calibration error** | For top-label ECE, group predictions by confidence and average each bin’s absolute accuracy–confidence gap, weighting by bin size | Check the binning scheme and inspect subgroup results |

---

### 5. Complete PyTorch CNN Classifier Implementation

\`\`\`python
import torch
import torch.nn as nn

class TinyImageClassifier(nn.Module):
    def __init__(self, num_classes=3):
        super().__init__()
        self.features = nn.Sequential(
            nn.Conv2d(3, 16, kernel_size=3, padding=1),  # (N, 16, 32, 32)
            nn.ReLU(),
            nn.MaxPool2d(kernel_size=2, stride=2),       # (N, 16, 16, 16)
            nn.Conv2d(16, 32, kernel_size=3, padding=1), # (N, 32, 16, 16)
            nn.ReLU(),
            nn.AdaptiveAvgPool2d((1, 1)),                # Global Avg Pool -> (N, 32, 1, 1)
        )
        self.head = nn.Linear(32, num_classes)

    def forward(self, x):
        x = self.features(x)
        x = torch.flatten(x, 1)  # (N, 32)
        return self.head(x)      # Raw logits (N, num_classes)

torch.manual_seed(0)
model = TinyImageClassifier(num_classes=3)
batch = torch.randn(2, 3, 32, 32)
with torch.inference_mode():
    logits = model.eval()(batch)
probs = torch.softmax(logits, dim=-1)

print("Logits shape:", tuple(logits.shape))
print("Predicted classes:", probs.argmax(dim=-1).tolist())
print("Row probability sums:", [round(float(s), 4) for s in probs.sum(dim=-1)])
# Output:
# Logits shape: (2, 3)
# Predicted classes: [0, 0]
# Row probability sums: [1.0, 1.0]
\`\`\`

---

### 6. Common Mistakes (Wrong vs. Right)

\`\`\`python
import torch
import torch.nn as nn

logits = torch.tensor([[2.0, 0.5, -1.0]])
target = torch.tensor([0])
criterion = nn.CrossEntropyLoss()

# WRONG: softmax first makes the loss treat probabilities as logits.
probs = torch.softmax(logits, dim=-1)
wrong_loss = criterion(probs, target)

# RIGHT: pass raw unnormalized logits directly to CrossEntropyLoss
right_loss = criterion(logits, target)

print(f"Double-softmax loss (WRONG): {wrong_loss.item():.4f}")  # 0.7017
print(f"Proper logit loss (RIGHT):   {right_loss.item():.4f}")  # 0.2413
\`\`\`

> [!WARNING]
> \`nn.CrossEntropyLoss\` in PyTorch internally fuses \`LogSoftmax + NLLLoss\` for numerical stability. When training with this loss, return **raw logits** from \`model.forward()\`, and apply \`torch.softmax\` only at inference time when displaying probabilities.

---

### 7. Advantages, Limitations & Real-World Applications

| Advantages of Pooling + Classification CNNs | Limitations |
| --- | --- |
| Dramatically cuts spatial compute (\`4×\` fewer activations per \`2×2\` pool) | Pooling discards exact pixel location (hurts localization/segmentation) |
| Global averaging can reduce the number of learned weights in the classifier | A single-label classifier assigns one target class per example. The image can still contain several objects. |
| Works across variable image resolutions with \`AdaptiveAvgPool2d\` | Confident misclassifications occur on out-of-distribution inputs |

**Real-world uses:** Medical X-ray triage (normal vs. pneumonia), manufacturing pass/fail quality sorting, plant disease identification, and content moderation tagging.

---

### 8. Quick Interview & Revision Q&A

:::qa What is the difference between \`MaxPool2d\` and \`AdaptiveAvgPool2d((1, 1))\`?
With default floor rounding, \`MaxPool2d(2,2)\` maps each spatial length to its integer half and drops an unmatched last row or column. \`AdaptiveAvgPool2d((1,1))\` returns one mean per channel.
:::

:::qa Why does \`MaxPool2d\` give local translation invariance?
A maximum stays unchanged if the same peak remains inside the window and no larger value enters. A shift across a window boundary can change the output. Pooling offers limited local tolerance to shifts.
:::

:::qa When do you use \`BCEWithLogitsLoss\` or \`CrossEntropyLoss\`?
For one class per image, supply K raw scores and a class index to cross-entropy. For multiple simultaneous tags supply raw scores and matching binary targets to BCEWithLogitsLoss. Apply softmax or per-tag sigmoid separately if you need probabilities.
:::
`,

  "cv-07": `
## Object Detection and Box Overlap — Complete Guide

**Image classification** answers *"What is in this photo?"* **Object detection** goes further by answering both **"What?"** (class label) and **"Where?"** (a rectangular **bounding box** around every object instance). To train and evaluate detectors, we measure how closely a predicted box matches a ground-truth box using **Intersection over Union (IoU)**.

> [!NOTE]
> Many detectors propose several overlapping boxes. IoU measures their overlap. Non-maximum suppression (NMS) keeps high-scoring candidates and can remove duplicates. Some set-prediction detectors avoid this step.

---

### 1. Bounding Box Formats & IoU Equation

| Format | Coordinates | Used By |
| --- | --- | --- |
| **\`xyxy\` (Corner)** | \`(x1, y1, x2, y2)\` = top-left & bottom-right | Pascal VOC, PyTorch (\`torchvision\`), Albumentations |
| **\`xywh\` (Top-Left + Size)** | \`(x1, y1, width, height)\` | COCO JSON annotations |
| **\`cxcywh\` (Center + Size)** | \`(cx, cy, width, height)\` (often normalized \`0–1\`) | YOLO family, DETR |

#### Intersection over Union (IoU) Formula
Use valid \`xyxy\` boxes with continuous boundary coordinates, so width is \`x2 − x1\`. Convert annotations with inclusive pixel indices to this convention first. Both boxes must use the same units.
\`\`\`text
inter_w = max(0, min(x2_a, x2_b) - max(x1_a, x1_b))
inter_h = max(0, min(y2_a, y2_b) - max(y1_a, y1_b))
Inter   = inter_w * inter_h
Union   = Area(A) + Area(B) - Inter
IoU     = Inter / Union
\`\`\`

---

### 2. How Non-Maximum Suppression (NMS) Works

| Step | Action | Why |
| --- | --- | --- |
| **1. Filter** | Drop boxes with confidence score \`< conf_thresh\` (e.g. \`0.25\`) | Removes low-confidence background noise |
| **2. Sort** | Sort remaining boxes (per class) by confidence descending | Highest-confidence box is most likely accurate |
| **3. Keep Top** | Pick the top-scoring box \`M\` and add it to final detections | Lock in the best candidate for this object |
| **4. Suppress** | Delete any other box with \`IoU(M, box) > iou_thresh\` (e.g. \`0.5\`) | Removes duplicate overlapping boxes on the same object |
| **5. Repeat** | Repeat steps 3–4 until no boxes remain | Handles multiple objects in the same image |

---

### 3. Worked Calculation: IoU Between Two Boxes

Compute IoU for Ground-Truth box \`A = (10, 10, 50, 50)\` and Predicted box \`B = (30, 20, 70, 60)\`:

| Quantity | Formula | Calculation | Result |
| --- | --- | --- | --- |
| \`Area(A)\` | \`(50 - 10) × (50 - 10)\` | \`40 × 40\` | \`1,600\` |
| \`Area(B)\` | \`(70 - 30) × (60 - 20)\` | \`40 × 40\` | \`1,600\` |
| Overlap \`x\` | \`min(50, 70) - max(10, 30)\` | \`50 - 30\` | \`20\` |
| Overlap \`y\` | \`min(50, 60) - max(10, 20)\` | \`50 - 20\` | \`30\` |
| **Intersection** | \`20 × 30\` | \`600\` | **\`600\`** |
| **Union** | \`1600 + 1600 - 600\` | \`2600\` | **\`2,600\`** |
| **IoU** | \`600 / 2600\` | \`0.2308\` | **\`0.231\`** |

If these are the only prediction and ground truth for this class and the matching cutoff is 0.50, the prediction is unmatched and counts as a false positive. The missed ground truth counts as a false negative.

---

### 4. Object Detection Metrics & Detector Families

| Metric | Definition | Strictness |
| --- | --- | --- |
| **AP@0.50** | Area under Precision-Recall curve at \`IoU ≥ 0.50\` | Lenient localization |
| **AP@0.75** | Area under Precision-Recall curve at \`IoU ≥ 0.75\` | Tight localization |
| COCO AP | Averages interpolated precision over recall levels, eligible categories and ten IoU thresholds from 0.50 to 0.95 in steps of 0.05 | Rewards tight localization |

| Detector Family | Examples | Speed | Key Trait |
| --- | --- | --- | --- |
| **One-Stage** | YOLO, SSD, RetinaNet | Very fast (real-time) | Predicts boxes & classes in one dense pass |
| **Two-Stage** | Faster R-CNN | Slower | Region Proposal Network (RPN) + RoI refinement |
| Set prediction | DETR | Depends on the architecture | One-to-one matching during training helps DETR predict a set without a separate NMS step |

---

### 5. Complete Python & NumPy Implementation (IoU + NMS)

\`\`\`python
import numpy as np

def box_iou(a, b):
    x1 = max(a[0], b[0])
    y1 = max(a[1], b[1])
    x2 = min(a[2], b[2])
    y2 = min(a[3], b[3])
    inter = max(0.0, x2 - x1) * max(0.0, y2 - y1)
    area_a = max(0.0, a[2] - a[0]) * max(0.0, a[3] - a[1])
    area_b = max(0.0, b[2] - b[0]) * max(0.0, b[3] - b[1])
    union = area_a + area_b - inter
    return inter / union if union > 0 else 0.0

def nms(boxes, scores, iou_thresh=0.5):
    # Supply prefiltered candidates from a single class.
    order = np.argsort(scores)[::-1]
    keep = []
    while len(order) > 0:
        i = int(order[0])
        keep.append(i)
        rest = order[1:]
        order = np.array([j for j in rest if box_iou(boxes[i], boxes[j]) <= iou_thresh], dtype=int)
    return keep

gt   = [10, 10, 50, 50]
pred = [30, 20, 70, 60]
print("Worked IoU:", round(box_iou(gt, pred), 4))

# Two overlapping boxes on Object 1 + one separate box on Object 2
boxes  = [[10, 10, 50, 50], [12, 12, 52, 52], [100, 100, 140, 140]]
scores = [0.92, 0.78, 0.85]
print("NMS kept indices:", nms(boxes, scores, iou_thresh=0.5))
# Output:
# Worked IoU: 0.2308
# NMS kept indices: [0, 2]
\`\`\`

---

### 6. Common Mistakes (Wrong vs. Right)

\`\`\`python
# WRONG: forgetting max(0, ...) on disjoint boxes!
# If box A is at x=[0, 10] and box B is at x=[20, 30], then:
# inter_w = min(10, 30) - max(0, 20) = 10 - 20 = -10
# If BOTH inter_w and inter_h are negative (-10 * -10 = +100), you get a FAKE positive IoU!

# RIGHT: always clamp both overlap width and height with max(0.0, ...)
inter_w = max(0.0, min(10, 30) - max(0, 20))  # 0.0
inter_h = max(0.0, min(10, 30) - max(0, 20))  # 0.0
print("Safe disjoint intersection:", inter_w * inter_h)  # 0.0
\`\`\`

> [!WARNING]
> **The double-negative IoU bug:** When two boxes are disjoint in *both* \`x\` and \`y\`, \`(-dx) * (-dy)\` becomes positive if you forget \`max(0, ...)\`! Always clamp \`inter_w\` and \`inter_h\` to \`0\` before multiplying.

---

### 7. Advantages, Limitations & Real-World Applications

| Advantages of Bounding-Box Detection | Limitations |
| --- | --- |
| A box uses only four coordinates | Axis-aligned boxes can include substantial background |
| Counts and localizes multiple overlapping instances | Standard NMS fails in dense crowds (suppresses truly distinct nearby people) |
| Well-standardized benchmarks (COCO mAP) | Small distant objects remain harder than large foreground objects |

**Real-world uses:** Autonomous vehicle pedestrian/cyclist detection, retail shelf inventory auditing, warehouse robotics pallet picking, and wildlife camera-trap counting.

---

### 8. Quick Interview & Revision Q&A

:::qa Why does COCO evaluate \`mAP@[.50:.95]\` instead of only \`mAP@0.50\`?
A sloppy box that barely covers half an object can still pass \`IoU ≥ 0.50\`. Averaging AP up to \`IoU = 0.95\` rewards detectors whose boxes hug object boundaries tightly.
:::

:::qa What happens if you set the NMS IoU threshold too low (e.g. \`0.1\`) vs. too high (e.g. \`0.95\`)?
Too low (\`0.1\`) suppresses genuinely separate objects standing close together (hurting **recall**). Too high (\`0.95\`) leaves multiple duplicate boxes on the same object (hurting **precision**).
:::

:::qa Why do modern detectors train with GIoU or CIoU loss instead of plain \`1 - IoU\`?
When boxes are strictly disjoint, IoU stays zero for many small moves. GIoU penalizes unused area inside the smallest enclosing box. CIoU instead adds normalized center distance and an aspect-ratio penalty. These give different geometric signals.
:::
`,

  "cv-08": `
## Segmentation and Mask Quality — Complete Guide

Segmentation predicts regions of an image. A semantic mask gives a class for each pixel. An instance model predicts masks for separate detected objects. Boundaries are estimates at a particular resolution.

> [!NOTE]
> Think of segmentation as **pixel-level classification**. A \`256 × 256\` image produces \`65,536\` simultaneous class predictions—so mask evaluation metrics must measure overlap precisely, especially when foreground objects occupy only a tiny fraction of pixels.

---

### 1. Three Types of Image Segmentation

| Type | Output Representation | Distinguishes Individual Objects? | Example |
| --- | --- | --- | --- |
| **Semantic Segmentation** | One class ID per pixel \`(H, W)\` | **No** (all cars share class \`car\`) | Drivable road vs. sidewalk vs. sky |
| **Instance Segmentation** | One binary mask + class per detected object | **Yes** (\`car_1\`, \`car_2\`, \`car_3\`) | Counting overlapping cells or pedestrians |
| **Panoptic Segmentation** | Unifies semantic ("stuff": sky, road) + instance ("things": cars, people) | Yes for "things", class-only for "stuff" | Full scene understanding for self-driving |

---

### 2. Mask Quality Metrics: Pixel Accuracy vs. IoU vs. Dice

Let **TP** = foreground pixels predicted foreground, **FP** = background predicted foreground, **FN** = foreground missed, **TN** = background predicted background.

| Metric | Formula | Range when defined | Effect of background |
| --- | --- | --- | --- |
| **Pixel Accuracy** | \`(TP + TN) / (TP + TN + FP + FN)\` | \`[0, 1]\` | **No!** (98% background → predicting all 0s gets 98%) |
| Foreground IoU | \`TP / (TP + FP + FN)\` | \`[0,1]\` | Excludes true negatives. Small objects can be sensitive to a few errors. |
| Foreground Dice | \`2TP / (2TP + FP + FN)\` | \`[0,1]\` | Also excludes true negatives. Define an empty-mask policy. |

#### Exact Relationship Between Dice and IoU
\`\`\`text
Dice = (2 * IoU) / (1 + IoU)        and        IoU = Dice / (2 - Dice)
\`\`\`
For the same counts with nonempty union, Dice is at least IoU, with equality at zero and one. Convert before averaging because the nonlinear formula need not hold for averages. Here two empty foreground masks count as a perfect match. Report this choice explicitly.

---

### 3. Worked Calculation: Why Pixel Accuracy Misleads

Suppose a \`10 × 10\` medical scan (\`100\` pixels) contains a tiny \`5\`-pixel tumor (\`95\` healthy pixels).
Compare **Model A (lazy: predicts all zeros)** vs. **Model B (finds 4 tumor pixels, 1 false positive)**:

| Model | TP | FP | FN | TN | Pixel Accuracy | IoU (Jaccard) | Dice (F1) |
| --- | --- | --- | --- | --- | --- | --- | --- |
| **Model A (all background)** | \`0\` | \`0\` | \`5\` | \`95\` | **\`95.0%\`** (misleading!) | **\`0.000\`** | **\`0.000\`** |
| **Model B (actual detector)** | \`4\` | \`1\` | \`1\` | \`94\` | \`98.0%\` | **\`4 / 6 = 0.667\`** | **\`8 / 10 = 0.800\`** |

Model A scores \`95%\` pixel accuracy while missing **100% of the tumor**! IoU (\`0.000\` vs \`0.667\`) and Dice (\`0.000\` vs \`0.800\`) immediately expose the truth.

---

### 4. Classic Segmentation Architectures

| Architecture | Core Idea | Primary Strength |
| --- | --- | --- |
| **U-Net** | Encoder-decoder with **skip connections** copying high-res early features to the decoder | Crisp boundaries even on small medical datasets |
| **DeepLabV3+** | Atrous (dilated) convolutions + Atrous Spatial Pyramid Pooling (ASPP) | Multi-scale context without losing resolution |
| **Mask R-CNN** | Faster R-CNN + parallel mask prediction head per RoI | Clean instance segmentation |
| **SAM (Segment Anything)** | Promptable Vision Transformer encoder + lightweight mask decoder | Zero-shot interactive segmentation from clicks/boxes |

---

### 5. Complete Python & NumPy Implementation

\`\`\`python
import numpy as np

# 10x10 ground-truth mask with a 5-pixel foreground object
gt = np.zeros((10, 10), dtype=np.uint8)
gt[2, 2:7] = 1  # 5 true foreground pixels

# Prediction: hits 4 of 5 pixels + 1 false positive at (2, 7)
pred = np.zeros((10, 10), dtype=np.uint8)
pred[2, 3:8] = 1

def mask_metrics(y_true, y_pred):
    if y_true.shape != y_pred.shape or not y_true.size:
        raise ValueError("Masks must have equal shapes and at least one pixel")
    if not all(np.isin(m, [0, 1]).all() for m in (y_true, y_pred)):
        raise ValueError("Expected binary mask values 0 and 1")
    t = y_true.astype(bool)
    p = y_pred.astype(bool)
    tp = np.logical_and(t, p).sum()
    fp = np.logical_and(~t, p).sum()
    fn = np.logical_and(t, ~p).sum()
    tn = np.logical_and(~t, ~p).sum()
    acc  = (tp + tn) / (tp + tn + fp + fn)
    union = tp + fp + fn
    iou = tp / union if union else 1.0
    dice = 2 * tp / (tp + union) if union else 1.0
    return acc, iou, dice

acc, iou, dice = mask_metrics(gt, pred)
print(f"Pixel Acc: {acc:.3f} | IoU: {iou:.3f} | Dice: {dice:.3f}")
# Output:
# Pixel Acc: 0.980 | IoU: 0.667 | Dice: 0.800
\`\`\`

---

### 6. Common Mistakes (Wrong vs. Right)

\`\`\`python
import numpy as np

# Empty ground truth AND empty prediction (no tumor present, model correctly predicts none)
gt_empty   = np.zeros((4, 4), dtype=np.uint8)
pred_empty = np.zeros((4, 4), dtype=np.uint8)

# WRONG: dividing 0 / 0 produces NaN and breaks epoch averaging!
# bad_iou = inter / union  -> ZeroDivisionError or NaN

# RIGHT: handle empty-union explicitly (or compute micro-IoU across the full dataset)
inter = np.logical_and(gt_empty == 1, pred_empty == 1).sum()
union = np.logical_or(gt_empty == 1, pred_empty == 1).sum()
safe_iou = 1.0 if union == 0 else inter / union
assert mask_metrics(gt_empty, pred_empty) == (1.0, 1.0, 1.0)
print("Empty-mask safe IoU:", safe_iou)  # 1.0
\`\`\`

> [!TIP]
> For multiclass mIoU, specify which classes count, whether background is included, and how absent classes are handled. Pooling counts over a dataset weights large objects differently from averaging per-image scores.

---

### 7. Advantages, Limitations & Real-World Applications

| Advantages of Pixel Segmentation | Limitations |
| --- | --- |
| Pixel counts estimate area when spatial scale is known | Pixel annotation can require more time than drawing a box |
| Separates irregular, curved, or touching shapes cleanly | High-resolution decoder feature maps demand heavy GPU VRAM |
| Skip connections preserve fine edges and thin structures | Sensitive to thin boundary errors (small shifts drop IoU sharply) |

**Real-world uses:** Tumor & organ volumetric measurement in radiology, autonomous driving drivable-area mapping, video call background replacement, and precision agriculture weed spraying.

---

### 8. Quick Interview & Revision Q&A

:::qa Why does U-Net use skip connections from the encoder to the decoder?
Downsampling in the encoder captures global context ("this is a kidney") but loses fine spatial coordinates. Skip connections pass high-resolution early feature maps directly to the decoder so it can reconstruct sharp pixel boundaries.
:::

:::qa When should you train with Dice Loss + Cross-Entropy instead of Cross-Entropy alone?
With a rare foreground, unweighted pixel cross-entropy may be dominated by background pixels. Dice loss emphasizes overlap. Define the empty-mask convention and compare against weighted cross-entropy on validation data.
:::

:::qa What is the difference between semantic and instance segmentation?
Semantic segmentation gives touching cars the same class label. Instance segmentation gives each car its own mask within a frame. Tracking the same car across frames requires additional association.
:::
`,

  "cv-90": `
## Real-Time Inference and Frame Budgets — Complete Guide

At 30 frames per second a new frame arrives about every 33.3 ms. A serial worker taking 250 ms per frame can process only four per second. If every frame matters, the backlog grows. If freshness matters more, consider dropping stale frames and measuring end-to-end latency as well as throughput.

> [!NOTE]
> **Latency** is how long one frame takes from capture to result (\`ms\`). **Throughput** is how many frames finish per second (\`FPS\`). Real-time interactive systems care about **tail latency (p95 / p99)**, not just average FPS!

---

### 1. Frame Budget & Pipeline Equations

\`\`\`text
Frame Budget (ms) = 1000 / Target_FPS
Serial service time = decode + preprocessing + transfers + model + postprocessing
End-to-end latency = queue delay + service time + any delivery delay
Serial capacity (FPS) = 1000 / mean_service_ms   (one worker, no overlap)
\`\`\`

| Target frame rate | Approximate interval | Example domain |
| --- | --- | --- |
| **15 FPS** | \`66.7 ms\` | Security analytics, retail foot-traffic counting |
| **30 FPS** | \`33.3 ms\` | Standard webcam, dashcam, video conferencing |
| **60 FPS** | \`16.7 ms\` | Robotics control loops, AR/VR tracking, sports broadcast |
| **120 FPS** | \`8.3 ms\` | High-speed industrial conveyor inspection |

---

### 2. Core Rules of Real-Time Vision Engineering

| Rule | What It Means | Why Violating It Hurts |
| --- | --- | --- |
| Time the whole path | Include input, transfers, inference, postprocessing and queues | Faster inference can still leave a slower preprocessing stage as the bottleneck |
| **Warm up before timing** | Run 10–20 dummy passes before starting the clock | First CUDA/TensorRT calls include kernel compilation spikes |
| **Synchronize GPU timers** | Call \`torch.cuda.synchronize()\` before reading wall clock | CUDA launches asynchronously—naive timers measure \`0.2 ms\` launch, not execution! |
| **Track p95 / p99, not just mean** | 95th/99th percentile catches GC pauses and thermal throttling | A \`20 ms\` average with \`90 ms\` p99 causes visible video stutter |

---

### 3. Worked Calculation: Auditing a 30 FPS Pipeline Budget

Target: **30 FPS → \`33.3 ms\` budget per frame**. Suppose profiling reveals:

| Pipeline Stage | Current Time (ms) | Share of Total | Optimization Applied | Optimized Time (ms) |
| --- | --- | --- | --- | --- |
| 1. Camera decode (1080p) | \`4.5 ms\` | \`11.2%\` | Hardware NVDEC decode | \`2.0 ms\` |
| 2. CPU Resize + Normalize | \`9.5 ms\` | \`23.6%\` | Move resize/norm to GPU | \`1.8 ms\` |
| 3. Model Forward (FP32) | \`21.0 ms\` | \`52.2%\` | Convert to **FP16 + TensorRT** | \`7.5 ms\` |
| 4. NMS + Box Scaling | \`5.2 ms\` | \`12.9%\` | Batched GPU NMS + \`conf_thresh\` | \`1.7 ms\` |
| **Total End-to-End** | **\`40.2 ms\` (\`24.9 FPS\`)** | \`100%\` | **Meets 30 FPS?** | **\`13.0 ms\` (\`76.9 FPS\`)** |

The original serial worker needs about 6.9 ms more than each arrival interval. A queue will grow unless work is dropped or capacity increases. At 13 ms per frame the nominal margin is 20.3 ms. Measure tail latency separately.

---

### 4. Optimization Levers & Trade-Offs

| Optimization | Potential benefit | What to verify | Engineering effort |
| --- | --- | --- | --- |
| Resize 640 × 640 to 480 × 480 | 43.75% fewer pixels | Small-object recall | Low |
| FP16 or BF16 | Smaller values and supported accelerator kernels | Numerical stability and prediction quality | Varies |
| INT8 quantization | Lower storage and potentially faster kernels | Calibration data and per-class accuracy | Varies |
| Runtime optimization | Fused operations can reduce overhead | Operator support and output tolerances on target hardware | Varies |
| Smaller backbone | Less computation | Accuracy and latency on representative inputs | Varies |

---

### 5. Complete Python Benchmarking & Budget Audit Script

\`\`\`python
import time
import numpy as np

def audit_frame_budget(stage_times_ms, target_fps=30.0):
    times = np.asarray(stage_times_ms, dtype=float)
    if not np.isfinite(target_fps) or target_fps <= 0:
        raise ValueError("Expected a positive finite frame rate")
    if times.ndim != 2 or not times.size or not np.isfinite(times).all() or (times < 0).any():
        raise ValueError("Expected a nonempty table of finite nonnegative durations")
    budget_ms = 1000.0 / target_fps
    totals = times.sum(axis=1)  # serial, non-overlapping stages
    if totals.mean() <= 0:
        raise ValueError("Mean service time must be positive")
    mean_ms = float(np.mean(totals))
    p95_ms  = float(np.percentile(totals, 95))
    p99_ms  = float(np.percentile(totals, 99))
    fits_budget = p95_ms <= budget_ms
    return {
        "budget_ms": round(budget_ms, 2),
        "mean_ms": round(mean_ms, 2),
        "p95_ms": round(p95_ms, 2),
        "p99_ms": round(p99_ms, 2),
        "est_fps": round(1000.0 / mean_ms, 1),
        "meets_p95_budget": fits_budget,
    }

# Simulated 100 frames: [decode, preprocess, model_fp16, postprocess]
rng = np.random.default_rng(42)
frames = np.column_stack([
    rng.normal(2.0, 0.2, 100),
    rng.normal(1.8, 0.2, 100),
    rng.normal(7.5, 0.6, 100),
    rng.normal(1.7, 0.3, 100),
])

report = audit_frame_budget(frames, target_fps=30.0)
for k, v in report.items():
    print(f"{k:18s}: {v}")
# Simulated output with NumPy 2.2.6 and seed 42
# budget_ms         : 33.33
# mean_ms           : 12.98
# p95_ms            : 14.3
# p99_ms            : 14.62
# est_fps           : 77.0
# meets_p95_budget  : True
\`\`\`

---

### 6. Common Mistakes (Wrong vs. Right)

\`\`\`python
import time
import torch

model = torch.nn.Conv2d(3, 16, 3, padding=1).eval()
x = torch.randn(1, 3, 224, 224)

# WRONG: benchmarking with autograd enabled (builds gradient graph & wastes RAM!)
# t0 = time.perf_counter(); y = model(x); t1 = time.perf_counter()

# RIGHT: disable gradients with inference_mode(), warm up, and average many runs
with torch.inference_mode():
    for _ in range(5):  # warmup
        _ = model(x)
    t0 = time.perf_counter()
    for _ in range(20):
        _ = model(x)
    elapsed_ms = (time.perf_counter() - t0) * 1000 / 20

print(f"Clean CPU latency: {elapsed_ms:.2f} ms/frame")
\`\`\`

> [!WARNING]
> A larger batch can improve throughput at the expense of waiting for more frames. Measure queue delay from capture, and set a maximum batch wait if freshness matters. The simulated 100 frames above illustrate the calculation. Use longer representative traces for reliable tail estimates.

---

### 7. Advantages, Limitations & Real-World Applications

| Advantages of Budget-Driven Deployment | Limitations |
| --- | --- |
| Predictable, stutter-free real-time user experience | Aggressive quantization or downscaling can miss rare small hazards |
| Exposes hidden CPU/I/O bottlenecks before buying bigger GPUs | Hardware-specific engines (TensorRT, CoreML) add deployment complexity |
| Enables edge deployment without cloud round-trip latency | Thermal throttling on mobile/edge chips degrades speed after minutes |

**Real-world uses:** Autonomous emergency braking, drone obstacle avoidance, factory high-speed defect sorting, surgical AR overlays, and real-time gesture recognition.

---

### 8. Quick Interview & Revision Q&A

:::qa Why can throughput above 60 FPS still miss a 33.3 ms latency target?
A worker that returns 16 results together after 250 ms processes 64 frames per second if kept busy. Each result takes at least 250 ms plus queue time. The frame rate and latency requirement are separate constraints.
:::

:::qa Why must you call \`torch.cuda.synchronize()\` when benchmarking PyTorch on a GPU?
CUDA kernel launches return to Python almost instantly while the GPU computes asynchronously in the background. Without synchronization, your timer only measures Python dispatch overhead, not actual model execution time.
:::

:::qa What is the difference between \`torch.no_grad()\` and \`torch.inference_mode()\`?
Both modes avoid recording reverse-mode gradients. Inference mode also skips bookkeeping for inference tensors and restricts their later use in autograd. Benchmark both for the intended workload.
:::
`
});
