// Section heading. The accent is the second, quieter half of the title.
function Head({ eyebrow, title, accent, text }: { eyebrow: string; title: string; accent: string; text?: string }) {
  return (
    <div className="head reveal">
      <div>
        <p className="eyebrow">{eyebrow}</p>
        <h2>{title} <em>{accent}</em></h2>
      </div>
      {text && <p>{text}</p>}
    </div>
  );
}

export default Head;
