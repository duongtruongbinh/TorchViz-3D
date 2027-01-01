// Qwen2.5-0.5B-Instruct on the first 300 of AG News test, shuffle(seed=0), read with `choose` of the Code Labs. A person answers what is passed on.
export const LAB = {
  items: 300,
  right: 239,
  /** Threshold, messages passed on, wrong ones still accepted. */
  cuts: [[0.5, 0, 61], [0.6, 4, 60], [0.7, 7, 58], [0.8, 12, 56], [0.9, 25, 50], [0.95, 34, 45], [0.98, 48, 39], [0.99, 57, 38], [0.995, 68, 33], [0.998, 91, 23], [0.999, 115, 15], [0.9995, 147, 9], [0.9998, 222, 5], [0.9999, 284, 3], [1, 300, 0]],
  /** Right answers of the whole system when the 0, 10, 20, … 300 least sure are passed on. */
  curve: [239, 244, 247, 253, 255, 261, 264, 268, 273, 277, 282, 283, 286, 288, 290, 291, 292, 293, 295, 295, 295, 295, 295, 295, 296, 296, 297, 297, 297, 300, 300],
} as const;
