import css from './Stickers.module.css';

const Choice = ({ label }) => {
  return (
    <div className={css.choiceTitle}>
      Обрано: {label || "Поки що нічого"}
    </div>
  );
};

export default Choice;