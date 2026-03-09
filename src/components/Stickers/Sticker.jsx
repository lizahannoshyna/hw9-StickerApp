import css from './Stickers.module.css';
import clsx from 'clsx';

const Sticker = ({ item, onSelect, isSelected }) => {
  return (
    <li 
      className={clsx(css.stickerItem, isSelected && css.selected)} 
      onClick={() => onSelect(item.label)}
    >
      <img src={item.img} alt={item.label} className={css.image} />
      <p className={css.label}>{item.label}</p>
    </li>
  );
};

export default Sticker;