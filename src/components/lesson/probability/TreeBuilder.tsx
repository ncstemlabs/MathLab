"use client";

import { useState } from "react";
import { ProbabilityTreeDiagram } from "@/components/graph/ProbabilityCharts";
import { Math as Tex, RichText } from "@/components/ui/Math";
import {
  defaultTreeInputs,
  formatDecimal,
  formatPercent,
  selectedPathsProbability,
  treeBranchLabels,
  treeNodeContextLabel,
  treeNodeIds,
  validateTree,
  type TreeNodeInputs,
  type TreeStages,
} from "@/lib/probability";

export function TreeBuilder() {
  const [stages, setStages] = useState<TreeStages>(2);
  const [inputs, setInputs] = useState<TreeNodeInputs>(() => defaultTreeInputs());
  const [selected, setSelected] = useState<Set<string>>(() => new Set());

  const validation = validateTree(inputs, stages);
  const internalNodes = treeNodeIds(stages);
  const selectedPaths = validation.paths.filter((path) => selected.has(path.key));
  const combined = validation.valid ? selectedPathsProbability(validation.paths, selected) : null;
  const leafCount = 2 ** stages;

  const changeStages = (next: TreeStages) => {
    setStages(next);
    setSelected(new Set());
  };

  const setBranch = (nodeKey: string, branch: 0 | 1, raw: string) => {
    setInputs((previous) => {
      const node = previous[nodeKey] ?? { p0: "", p1: "" };
      return {
        ...previous,
        [nodeKey]: branch === 0 ? { ...node, p0: raw } : { ...node, p1: raw },
      };
    });
  };

  const togglePath = (key: string) => {
    setSelected((previous) => {
      const next = new Set(previous);
      if (next.has(key)) next.delete(key);
      else next.add(key);
      return next;
    });
  };

  const selectAll = () => setSelected(new Set(validation.paths.map((path) => path.key)));
  const clearSelection = () => setSelected(new Set());

  const resetTree = () => {
    setInputs(defaultTreeInputs());
    setSelected(new Set());
  };

  const selectedNames = selectedPaths.map((path) => path.labels.join(" then "));

  return (
    <div className="cp-lab-card" data-testid="tree-builder">
      <p className="prose cp-lab-lead">
        <RichText text="A probability tree shows a multi-stage experiment as a sequence of branches. At the start of each node, the branches leaving that node must add up to **1**, because after reaching that node one of the possible next outcomes must happen. Multiply branch probabilities along a path to get the probability of that combined outcome. Change any branch probability and the tree checks every node for you." />
      </p>

      <div className="cp-mode-row">
        <div className="cp-segmented" role="group" aria-label="Number of stages">
          <button
            type="button"
            className={`cp-segment${stages === 2 ? " is-active" : ""}`}
            aria-pressed={stages === 2}
            onClick={() => changeStages(2)}
            data-testid="tree-stages-2"
          >
            2 stages · 4 outcomes
          </button>
          <button
            type="button"
            className={`cp-segment${stages === 3 ? " is-active" : ""}`}
            aria-pressed={stages === 3}
            onClick={() => changeStages(3)}
            data-testid="tree-stages-3"
          >
            3 stages · 8 outcomes
          </button>
        </div>
        <button type="button" className="button button-ghost cp-small-button" onClick={resetTree} data-testid="tree-reset">
          Restore valid example
        </button>
      </div>

      <div className="cp-tree-status-row">
        <span
          className={`cp-status-pill${validation.valid ? " is-valid" : " is-invalid"}`}
          role="status"
          aria-live="polite"
          data-testid="tree-status"
        >
          {validation.valid ? "Tree is valid · all branch sums equal 1" : `${validation.errors.length} node error${validation.errors.length === 1 ? "" : "s"} · fix before calculating`}
        </span>
        <span className="sd-small-note">
          Stage 1 uses event A; stage 2 uses B; stage 3 uses C. Each stage has two complementary branches,
          the event and its complement (marked ᶜ).
        </span>
      </div>

      {!validation.valid && (
        <div className="cp-error-panel" role="alert" data-testid="tree-errors">
          <p className="cp-error-title">Branch probabilities need attention</p>
          <ul className="cp-error-list">
            {validation.errors.map((message) => (
              <li key={message}>{message}</li>
            ))}
          </ul>
          <p className="sd-small-note">
            Path probabilities and the combined-outcome result are blocked until every node is valid. Each
            probability must be a number from 0 to 1, and the two branch probabilities leaving each node
            must sum to exactly 1.
          </p>
        </div>
      )}

      <div className="cp-tree-work-area">
        <div className="info-card cp-tree-editor-card">
          <h3 className="panel-title">Branch probabilities</h3>
          <p className="sd-small-note">
            Enter decimals from 0 to 1 (or simple fractions such as 3/4). At every node, the two probabilities
            are conditional on reaching that node. They must add up to 1.
          </p>
          <div className="cp-tree-node-list">
            {internalNodes.map((nodeKey) => {
              const node = validation.nodes[nodeKey];
              const labels = treeBranchLabels(nodeKey);
              const raw = inputs[nodeKey] ?? { p0: "", p1: "" };
              const depth = nodeKey.length;
              const testKey = nodeKey || "root";
              const errorId = `cp-tree-error-${testKey}`;
              const contextLabel = treeNodeContextLabel(nodeKey);
              return (
                <section key={testKey} className={`cp-tree-node-card${node.error ? " is-invalid" : " is-valid"}`} aria-label={contextLabel}>
                  <header className="cp-tree-node-head">
                    <div>
                      <span className="cp-tree-node-depth">
                        {depth === 0 ? "Stage 1" : depth === 1 ? "Stage 2" : "Stage 3"}
                      </span>
                      <h4 className="cp-tree-node-title">{contextLabel}</h4>
                    </div>
                    <span className={`cp-node-badge${node.error ? " is-invalid" : " is-valid"}`}>
                      {node.error ? "Fix sum" : "Sum = 1"}
                    </span>
                  </header>
                  <div className="cp-tree-branch-inputs">
                    {[0, 1].map((branch) => {
                      const bit = branch as 0 | 1;
                      const error = node.error;
                      const fieldId = `cp-tree-input-${testKey}-${bit}`;
                      return (
                        <div key={bit} className="sd-field">
                          <label className="sd-field-label" htmlFor={fieldId}>
                            P({labels[bit]}) at this node
                          </label>
                          <input
                            id={fieldId}
                            className="sd-input cp-prob-input"
                            type="text"
                            inputMode="decimal"
                            autoComplete="off"
                            spellCheck={false}
                            value={bit === 0 ? raw.p0 : raw.p1}
                            onChange={(event) => setBranch(nodeKey, bit, event.target.value)}
                            aria-invalid={Boolean(error)}
                            aria-describedby={error ? errorId : undefined}
                            data-testid={`tree-input-${testKey}-${bit}`}
                          />
                        </div>
                      );
                    })}
                  </div>
                  <p
                    className={`cp-node-sum-line${node.error ? " is-invalid" : " is-valid"}`}
                    id={node.error ? errorId : undefined}
                    data-testid={`tree-node-sum-${testKey}`}
                  >
                    {node.sum !== null ? (
                      <>
                        Sum: {formatDecimal(node.p0 ?? 0, 4)} + {formatDecimal(node.p1 ?? 0, 4)} ={" "}
                        <strong>{formatDecimal(node.sum, 4)}</strong>
                        {node.error ? ` · ${node.error}` : " ✓"}
                      </>
                    ) : (
                      node.error ?? "Enter both branch probabilities."
                    )}
                  </p>
                </section>
              );
            })}
          </div>
        </div>

        <div className="info-card cp-tree-visual-card">
          <h3 className="panel-title">Probability tree · {stages} stages</h3>
          <ProbabilityTreeDiagram validation={validation} stages={stages} selected={selected} />
          <p className="sd-small-note cp-tree-scroll-hint">
            Branch labels show the outcome and its probability. Leaf labels show each path probability P.
            Selected outcomes are highlighted. On a narrow screen, scroll the diagram sideways if needed.
          </p>
          <div className="cp-tree-default-note">
            <strong>Default example:</strong> P(A) = 0.6, P(Aᶜ) = 0.4. After A: P(B | A) = 0.5, P(Bᶜ | A) = 0.5.
            After Aᶜ: P(B | Aᶜ) = 0.3, P(Bᶜ | Aᶜ) = 0.7.
            {stages === 3 ? " Stage 3 branches are conditional on the preceding path and each pair sums to 1." : ""}
          </div>
        </div>
      </div>

      <div className="cp-tree-lower-grid">
        <div className="info-card cp-paths-card">
          <div className="cp-log-head">
            <h3 className="panel-title">Outcomes and path probabilities</h3>
            <span className="sd-small-note">{leafCount} final outcomes</span>
          </div>
          <div className="cp-path-list" data-testid="tree-path-list">
            {validation.paths.map((path) => {
              const checked = selected.has(path.key);
              const factorText = path.probabilities.every((p) => p !== null)
                ? path.probabilities.map((p) => formatDecimal(p, 3)).join(" × ")
                : "—";
              const name = path.labels.join(" then ");
              return (
                <div key={path.key} className={`cp-path-row${checked ? " is-selected" : ""}`} data-testid={`tree-path-${path.key}`}>
                  <label className="cp-path-check">
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => togglePath(path.key)}
                      aria-label={`Select outcome ${name}`}
                      data-testid={`tree-path-checkbox-${path.key}`}
                    />
                    <span className="cp-path-name">{path.labels.join(" → ")}</span>
                  </label>
                  <span className="cp-path-calc">
                    {validation.valid ? `${factorText} = ${formatDecimal(path.probability, 4)}` : "Blocked: fix tree errors"}
                  </span>
                  <span className="cp-path-value" data-testid={`tree-path-prob-${path.key}`}>
                    {validation.valid && path.probability !== null
                      ? `${formatDecimal(path.probability, 4)} · ${formatPercent(path.probability, 2)}`
                      : "—"}
                  </span>
                </div>
              );
            })}
          </div>
          <p className="sd-small-note">
            Each path probability is the product of the branch probabilities along that path, from the root
            to the leaf. When the tree is valid, the probabilities of all {leafCount} final outcomes add up to 1.
          </p>
        </div>

        <div className="info-card cp-combined-card" aria-live="polite">
          <h3 className="panel-title">Selected combined outcomes</h3>
          <p className="sd-small-note">
            Check one or more final outcomes to add their probabilities. Selecting outcomes combines them
            with “or”: since final outcomes are mutually exclusive, add their path probabilities.
          </p>
          <div className="cp-chip-row cp-tree-select-actions">
            <button type="button" className="button button-soft cp-small-button" onClick={selectAll} data-testid="tree-select-all">
              Select all
            </button>
            <button
              type="button"
              className="button button-ghost cp-small-button"
              onClick={clearSelection}
              disabled={selected.size === 0}
              data-testid="tree-clear-selection"
            >
              Clear selection
            </button>
          </div>

          {!validation.valid ? (
            <div className="cp-inline-error" role="alert" data-testid="tree-combined-blocked">
              <strong>Combined probability blocked.</strong> The tree has invalid branch probabilities or a
              node whose branches do not sum to 1. Fix the highlighted nodes above, then the selected-outcome
              total will appear here.
            </div>
          ) : selected.size === 0 ? (
            <p className="cp-combined-empty" data-testid="tree-combined-empty">
              No outcomes selected yet. Check at least one outcome in the path list to calculate a combined
              probability.
            </p>
          ) : (
            <div className="cp-combined-result">
              <p className="cp-combined-selected" data-testid="tree-selected-list">
                Selected ({selectedPaths.length} of {leafCount}): {selectedNames.join(" or ")}
              </p>
              <div className="cp-combined-math">
                <Tex>
                  {`P(\\text{selected}) = ${selectedPaths
                    .map((path) => formatDecimal(path.probability, 4))
                    .join(" + ")} = ${formatDecimal(combined, 4)}`}
                </Tex>
              </div>
              <div className="cp-live-chips">
                <span>Decimal <strong data-testid="tree-combined-value">{formatDecimal(combined, 4)}</strong></span>
                <span>Percent <strong>{formatPercent(combined, 2)}</strong></span>
                <span>Outcomes <strong>{selectedPaths.length} of {leafCount}</strong></span>
              </div>
              <p className="sd-small-note">
                {selectedPaths.length === leafCount
                  ? "You selected every final outcome. Their probabilities add to 1, the probability of the entire sample space."
                  : "Add the probabilities of the selected final outcomes because they cannot happen at the same time."}
              </p>
            </div>
          )}

          <div className="cp-tree-why">
            <h4 className="cp-subhead">Why must branches leaving a node sum to 1?</h4>
            <p className="sd-small-note">
              Once a path reaches a node, the next stage has two complementary outcomes: the event and its
              complement. One of them must happen, and they cannot both happen, so their conditional
              probabilities must add to 1. For example, at the root, P(A) + P(Aᶜ) = 1. At a deeper node after A,
              P(B | A) + P(Bᶜ | A) = 1. A value outside 0 to 1 is not a probability at all, and branches that do
              not sum to 1 leave some probability missing or create extra probability, so path products no
              longer describe a valid experiment.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
