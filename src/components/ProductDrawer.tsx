import type { Category } from "../data";
import { Dialog, Icon, Photo } from "../ui";

function ProductDrawer({ category, onClose, onEnquire }: { category: Category; onClose: () => void; onEnquire: (title: string) => void }) {
  return (
    <Dialog className="drawer" label={category.title} onClose={onClose}>
      <div className="drawer-bar">
        <p><b>{category.number}</b>{category.division}</p>
        <button type="button" className="square" onClick={onClose} aria-label="Close details"><Icon name="close" /></button>
      </div>
      <Photo className="drawer-photo" name={category.image} alt={category.imageAlt} sizes="(max-width: 680px) 100vw, 680px" eager />
      <div className="drawer-body">
        <h2>{category.title}</h2>
        <p>{category.description}</p>
        <h3>Options <small>{category.options.length}</small></h3>
        <ul className="option-list">{category.options.map(o => <li key={o}>{o}</li>)}</ul>
        <dl>
          <dt>Typical applications</dt>
          <dd>{category.use}</dd>
          <dt>What to discuss</dt>
          <dd>{category.consider}</dd>
        </dl>
        <p className="note">Final availability, system series and technical specification are confirmed against the project brief.</p>
      </div>
      <div className="drawer-foot">
        <button type="button" className="button primary" onClick={() => onEnquire(category.title)}>Enquire about this <Icon name="arrow" /></button>
      </div>
    </Dialog>
  );
}

export default ProductDrawer;
