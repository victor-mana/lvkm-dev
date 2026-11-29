// Drawn stand-ins for screens that hold company data. Example data only.

export function Schematic({ name }: { name: "os" | "assistant" }) {
  if (name === "os") {
    return (
      <div className="schem" role="img" aria-label="Schematic of the Manbrella OS order screen with example data">
        <div className="bar">
          <span>Operations · schematic</span>
          <span>Example data</span>
        </div>
        <div className="body">
          <div className="side">
            <span className="on">Next steps</span>
            <span>Orders</span>
            <span>Stock</span>
            <span>Approvals</span>
            <span>Customers</span>
          </div>
          <div className="main">
            <div className="strong">Next steps · today</div>
            <div className="row"><span>IND-0142 · Sample Foods · collect deposit</span><span className="tag">Waiting on payment</span></div>
            <div className="row"><span>STK-0087 · 330 ml amber · release to warehouse</span><span className="tag">Needs approval</span></div>
            <div className="row"><span>IND-0139 · Example Water · book sea freight</span><span className="tag">Ready</span></div>
            <div className="row"><span>STK-0091 · 28 mm caps · count on arrival</span><span className="tag">Warehouse</span></div>
          </div>
          <div className="panel">
            <div className="strong">Approve release</div>
            <div className="muted">STK-0087 · 1,200 pcs</div>
            <div className="muted">Requested by Sales</div>
            <div className="fakebtn">Approve as Owner</div>
            <div className="ghost">Send back</div>
          </div>
        </div>
        <div className="ledger">
          <span>Stock ledger · append-only</span>
          <span className="num">+5,000 received</span>
          <span className="num">−1,200 released</span>
        </div>
      </div>
    );
  }
  return (
    <div className="schem" role="img" aria-label="Schematic of a Manbrella Assistant chat with example data">
      <div className="bar">
        <span>Assistant chat · schematic</span>
        <span>Example data</span>
      </div>
      <div className="body">
        <div className="main chat">
          <div className="bubble me">Draft a reply to the Sample Foods quote request.</div>
          <div className="bubble">Draft ready. I filled the specs from the last order. The price lines need a person.</div>
          <div className="bubble wide">
            <div className="strong">Reply to buyer@example.com</div>
            <div className="muted">Thank you for the request. Please find our quote for 5,000 pcs…</div>
            <div className="btnrow">
              <span className="fakebtn">Send</span>
              <span className="ghost">Edit</span>
              <span className="ghost">Discard</span>
            </div>
          </div>
          <div className="muted tiny">Buttons handled by the gateway</div>
        </div>
        <div className="panel">
          <div className="strong">Warehouse view</div>
          <div>Qty 5,000</div>
          <div>Price <span className="redact" /></div>
          <div>Terms <span className="redact" /></div>
        </div>
      </div>
    </div>
  );
}
