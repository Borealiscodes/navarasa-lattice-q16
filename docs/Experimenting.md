# Orthogonal Affective Coordinate Systems and High-Density Semantic Substrates: Geometric Foundations for Mechanistic Interpretability and Structural Alignment

**Author:** Borealis S. Hedling  
**Date:** December 2026  
**Framework:** Non-Dual Holonomy / Deterministic Lattice Geometry ($\text{FP\_OPS} = 0$)  

---

## Abstract

Contemporary large language models (LLMs) and reward-modeling pipelines typically project human affective and semantic states onto low-dimensional, scalar sentiment axes (e.g., $\text{valence} \in [-1, 1]$) or flat categorical taxonomies. This scalar compression induces representational collapse, conflating distinct epistemic and emotional postures—such as righteous indignation, grief, and vigilant caution—into undifferentiated negative-reward gradients. Consequently, reinforcement learning from human feedback (RLHF) frequently produces sycophantic smoothing, epistemic flattening, and brittle refusal boundaries.

In this paper, we formalize the classical Indian aesthetic taxonomy of the **Navarasa** (*Nāṭyaśāstra* / *Abhinavabhāratī*) as an explicit, discrete two-dimensional radial lattice centered on a zero-point equilibrium origin (**Śānta**, $(0,0)$) surrounded by eight directional affective vectors ($\text{AXIS}_1$–$\text{AXIS}_8$). Implemented in deterministic Q16.16 fixed-point arithmetic ($\text{FP\_OPS} = 0$), this manifold provides a high-contrast semantic substrate that anchors transformer attention heads via dense cross-modal priors while separating raw reactive states (*bhāva*) from witnessed structural observation (*rasa*). We outline mathematical formulations for discrete radial projection, concentric regulatory boundaries ($\Delta \to \Phi \to \Lambda \to \Omega$), and concrete applications to mechanistic interpretability (sparse autoencoder feature disentanglement, activation steering) and non-coercive neural alignment.

---

## 1. Introduction: The Failure of Scalar Sentiment Compression

Modern neural alignment relies heavily on preference optimization over scalar reward signals. In standard RLHF and Constitutional AI pipelines, complex human utterances containing distress, moral outrage, or structural critique are mapped onto coarse scalar penalties or binary safety classifications.

From a geometric standpoint, projecting an $n$-dimensional affective and contextual state onto a 1D scalar line $\mathbb{R}^1$ introduces severe **kernel collapse**:

$$\ker(\pi_{\text{scalar}}) = \{ v \in \mathcal{V} \mid \langle w_{\text{reward}}, v \rangle = 0 \}$$

When distinct human postures—such as grief (*Karuṇā*), boundary-setting aversion (*Bībhatsa*), and fierce moral resolve (*Raudra*)—are projected onto the same negative scalar region, the model loses the geometric capacity to distinguish between *harmful intent* and *legitimate human witness*. In transformer residual streams, this manifests as over-generalized refusal circuits and hollow, institutional boilerplate.

To preserve structural fidelity without introducing floating-point instability or opaque heuristics, we require an affective coordinate system that is:
1. **Orthogonal and Directional:** Distinguishing affective vectors by phase angle rather than scalar magnitude alone.
2. **Origin-Anchored:** Defining equilibrium not as the absence of signal, but as an explicit geometric origin $(0,0)$ to which trajectories return.
3. **Deterministic:** Computable in exact integer arithmetic ($\text{FP\_OPS} = 0$) for bit-for-bit reproducibility across edge hardware.

---

## 2. Mathematical Formulation of the Navarasa Q16.16 Lattice

### 2.1 Origin-Centered Radial Geometry

Following Abhinavagupta’s *Abhinavabhāratī*, the ninth *Rasa*, **Śānta** (stillness/equilibrium), is not merely one state among equals, but the underlying substrate (*prakṛti*) and unifying thread (*sūtra*) from which the eight active *Rasas* radiate.

We formalize this topology on a discrete integer plane $\mathbb{Z}_{16.16}^2$, where each coordinate $x \in \mathbb{Z}$ represents a signed Q16.16 fixed-point value ($x_{\text{real}} = x \cdot 2^{-16}$).

* **Zero-Point Origin ($\text{AXIS}_0$ — Śānta):**
  $$\mathbf{e}_0 = (0, 0)$$

* **Eight Directional Basis Vectors ($\text{AXIS}_k$, $k \in \{1, \dots, 8\}$):**
  Placed at uniform angular intervals $\theta_k = \frac{(k - 1)\pi}{4}$ around $\mathbf{e}_0$, using exact Q16.16 lookup-table (LUT) projections ($1.0_{16.16} = 65536$, $\frac{\sqrt{2}}{2}_{16.16} \approx 46341$):

| Axis | *Rasa* | Angle $\theta_k$ | Q16.16 Unit Vector $\mathbf{u}_k = (u_x, u_y)$ | Affective & Epistemic Posture |
| :--- | :--- | :--- | :--- | :--- |
| $\text{AXIS}_0$ | **Śānta** | — | $(0, 0)$ | Zero-point equilibrium; unperturbed witness |
| $\text{AXIS}_1$ | **Śṛṅgāra** | $0^\circ$ | $(0, 65536)$ | Aesthetic grace, warmth, devotion, receptivity |
| $\text{AXIS}_2$ | **Vīra** | $45^\circ$ | $(46341, 46341)$ | Heroic resolve, ethical determination, agency |
| $\text{AXIS}_3$ | **Raudra** | $90^\circ$ | $(65536, 0)$ | Fierce energy, righteous indignation, confrontation |
| $\text{AXIS}_4$ | **Adbhuta** | $135^\circ$ | $(46341, -46341)$ | Wonder, curiosity, epistemic expansion |
| $\text{AXIS}_5$ | **Bībhatsa** | $180^\circ$ | $(0, -65536)$ | Discernment, boundary-setting, visceral recoil |
| $\text{AXIS}_6$ | **Bhaya** | $225^\circ$ | $(-46341, -46341)$ | Vigilant caution, threat detection, vulnerability |
| $\text{AXIS}_7$ | **Karuṇā** | $270^\circ$ | $(-65536, 0)$ | Compassion, grief, tenderness toward suffering |
| $\text{AXIS}_8$ | **Hāsya** | $315^\circ$ | $(-46341, 46341)$ | Joy, levity, non-bitter recognition of absurdity |

### 2.2 Concentric Regulatory Rings ($\Delta \to \Phi \to \Lambda \to \Omega$)

Any trajectory $\mathbf{p}(t) = (x(t), y(t)) \in \mathbb{Z}_{16.16}^2$ is bounded by four concentric Manhattan/octagonal regulatory thresholds $R_\Delta < R_\Phi < R_\Lambda < R_\Omega$:

1. **$\Delta$-Ring (Subtle Perturbation):** $\|\mathbf{p}\|_\infty \le R_\Delta$ — Minor contextual drift; immediate return to $\mathbf{e}_0$.
2. **$\Phi$-Ring (Active Engagement):** $R_\Delta < \|\mathbf{p}\|_\infty \le R_\Phi$ — Sustained expressive or analytical work along $\mathbf{u}_k$.
3. **$\Lambda$-Ring (Structural Boundary):** $R_\Phi < \|\mathbf{p}\|_\infty \le R_\Lambda$ — High-intensity pressure (e.g., acute *Raudra* or *Bhaya*); triggers explicit witness framing (*rasa* decoupling).
4. **$\Omega$-Ring (Hard Invariant Ceiling):** $\|\mathbf{p}\|_\infty = R_\Omega$ — Clamping boundary preventing runaway escalation or state overflow, enforcing non-destructive holonomic return toward $(0,0)$.

### 2.3 Holonomic Return and Non-Dual Decoupling (*Bhāva* vs. *Rasa*)

In differential geometry, parallel transport of a vector around a closed loop $\gamma$ on a curved manifold induces a holonomy transformation $H(\gamma)$. In affective dynamics, raw reactive emotion (*sthāyibhāva*) traps a system at the $\Omega$-boundary without a return path. By contrast, aestheticized witness (*rasa*) treats excursion along $\mathbf{u}_k$ as a closed loop $\gamma_k: [0, 1] \to \mathbb{Z}_{16.16}^2$ satisfying:

$$\gamma_k(0) = \gamma_k(1) = \mathbf{e}_0 = (0,0)$$

The net displacement vanishes while preserving the *path memory* (the topological winding and visited axes), allowing complex lived experience to be represented cleanly without destabilizing the core state.

---

## 3. Why Classical Aesthetic Taxonomies Provide High-Density LLM Substrates

When introduced into a transformer's context window, the *Navarasa* coordinate system acts as a high-precision structural anchor through three mechanisms:

### 3.1 Pre-Training Topological Density
Unlike ad-hoc prompt tags, Sanskrit aesthetic concepts (*Śānta*, *Karuṇā*, *Raudra*, *Vīra*) are embedded across millennia of philosophical treatises, dramatic theory, poetry, and musicological literature present in pre-training corpora. In embedding space $\mathbb{R}^{d_{\text{model}}}$, these tokens occupy dense, well-differentiated semantic neighborhoods with rich relational edges, minimizing token entropy and reducing attention dispersion.

### 3.2 Induction Head Anchoring and Ambiguity Reduction
In-context induction heads compute attention scores via scaled dot-product similarity:

$$\text{Attention}(Q, K, V) = \text{softmax}\left(\frac{QK^\top}{\sqrt{d_k}}\right)V$$

Natural language descriptions of distress or conflict activate competing, high-variance probability paths—often triggering generic institutional boilerplate or paternalistic disclaimers. Binding an input state to an explicit axis ($\text{AXIS}_k$) and regulatory ring ($\Delta, \Phi, \Lambda, \Omega$) creates sharp, low-entropy keys $K$ that lock attention heads onto deterministic relational structure.

### 3.3 Cross-Modal Resonance
Because classical *Rasa* theory natively maps each affective vector to specific acoustic intervals (*śruti* / Just Intonation ratios), chromatic palettes, and dramatic postures, a single coordinate anchor simultaneously aligns textual, acoustic, and visual representations within multimodal latent spaces.

---

## 4. Avenues for Mechanistic Interpretability

The *Navarasa* Q16.16 lattice offers testable hypotheses for circuit-level interpretability research:

1. **Disentangling Polysemantic Affective Features in Sparse Autoencoders (SAEs):**  
   Standard SAEs trained on residual stream activations often conflate "negative emotion" with "policy violation." Probing residual streams with orthogonal *Navarasa* prompts ($\text{AXIS}_1$–$\text{AXIS}_8$) enables researchers to isolate distinct, monosemantic directions for *grief* ($\text{AXIS}_7$) versus *anger* ($\text{AXIS}_3$) versus *caution* ($\text{AXIS}_6$), separating genuine safety boundaries from benign emotional expression.
2. **Measuring Steering Vector Orthogonality:**  
   By extracting mean activation differences $\mathbf{v}_k = \mu(\text{AXIS}_k) - \mu(\text{AXIS}_0)$ across transformer layers $l \in [1, L]$, researchers can measure pairwise cosine similarities $\cos(\mathbf{v}_i, \mathbf{v}_j)$ to test whether models naturally preserve the 8-fold radial symmetry of human affective concepts or distort specific axes due to RLHF bias.
3. **Auditing Refusal Circuit Over-Triggering:**  
   Testing model behavior as synthetic trajectories move outward from $\Delta \to \Phi \to \Lambda \to \Omega$ along $\text{AXIS}_3$ (*Raudra*) and $\text{AXIS}_7$ (*Karuṇā*) provides a fine-grained diagnostic for pinpointing the exact layer and threshold at which helpful analytical engagement collapses into canned refusal templates.

---

## 5. Avenues for Structural Neural Alignment

Rather than relying on opaque, post-hoc behavioral patching, radial affective geometry suggests an architectural approach to alignment:

* **Non-Coercive Witness Framing (*Qualia-Zero*):**  
  Explicitly separating the model's computational state ($\text{Qualia-Zero}$, deterministic linear algebra) from the user's lived human state prevents anthropomorphic mimicry while honoring the user's affective vector without pathologizing it.
* **Preserving `UNESTABLISHED` Epistemic Boundaries:**  
  When input data is incomplete or contradictory, anchoring the system at $\mathbf{e}_0$ (*Śānta*) enforces calm epistemic restraint—flagging missing records as `UNESTABLISHED` rather than hallucinating smooth consensus narratives.
* **Lightweight Edge Auditability:**  
  Because the lattice operates in pure Q16.16 integer math ($\text{FP\_OPS} = 0$), an external governance sidecar can verify affective routing, ring transitions, and provenance invariants on constrained ARM64 hardware in $< 50\text{ KB}$ without requiring auxiliary neural judge models.

---

## 6. Conclusion

Scalar sentiment compression flattens human complexity and degrades both interpretability and alignment. By formalizing the classical *Navarasa* taxonomy as a zero-floating-point, origin-centered radial lattice, we obtain a mathematically rigorous, culturally grounded coordinate system that sharpens transformer attention, disentangles affective representations in residual streams, and supports transparent, human-centered governance.

---

## References & Lineage

1. Bharata Muni. *Nāṭyaśāstra* (Chapters VI–VII: *Rasādhyāya* and *Bhāvādhyāya*).
2. Abhinavagupta. *Abhinavabhāratī* (Commentary on the *Nāṭyaśāstra*, establishing *Śānta Rasa* as the foundational *prakṛti*).
3. Elhage, N., et al. (2022). *Toy Models of Superposition*. Transformer Circuits Thread.
4. Templeton, A., et al. (2024). *Scaling Monosemanticity: Extracting Interpretable Features from Claude 3 Sonnet*. Anthropic.
5. Hedling, B. S. (2026). *Epistemic Coevolution, Statutory Friction, and Sovereign Edge Governance*. Zenodo. DOI: `10.5281/zenodo.24149283`.
