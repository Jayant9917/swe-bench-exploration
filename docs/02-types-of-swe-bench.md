# Benchmark variants

| Variant | Test tasks | Focus |
|---|---:|---|
| SWE-bench (original) | 2,294 | Real issues across established Python projects |
| Lite | 300 | More economical evaluation using selected original tasks |
| Verified | 500 | Human-reviewed problems selected for evaluation quality |
| Multimodal (original) | 517 | Issues with visual context and web software |
| Multimodal v2 | 480 | Updated tasks selected for reproducibility |

A score is meaningful in relation to its dataset release and split. A percentage on the original benchmark cannot be directly interpreted as equivalent to the same percentage on Lite or Verified.

The simulator exposes variant metadata through GET /api/benchmarks. It uses a single invented sample task independent of those datasets.

Sources: [Original benchmark](https://huggingface.co/datasets/princeton-nlp/SWE-bench), [Lite](https://www.swebench.com/lite), [Verified](https://huggingface.co/datasets/princeton-nlp/SWE-bench_Verified), [Multimodal](https://www.swebench.com/multimodal.html).

