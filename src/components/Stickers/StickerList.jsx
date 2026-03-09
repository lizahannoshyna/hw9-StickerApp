import React, { Component } from "react";
import Sticker from "./Sticker";
import Choice from "./Choice";
import stickersData from "../../data/stickers.json";
import css from "./Stickers.module.css";

// State: склад із сировиною (даними).
// Methods (наприклад, handleSelect): інструкції, що робити, коли щось стається.
// Render: це головний конвеєр.

class StickerList extends Component {
  // стан обраного стікера. спочатку null, бо при відкритті сторінки ще нічого не обрано.
  state = {
    selectedSticker: null,
  };

  // метод. бере назву стікера (label) і записує її в "пам'ять" (state)
  handleSelect = (label) => {
    this.setState({ selectedSticker: label }); //
    console.log("Обраний стікер:", label);
  };

  // повернення того, що має відображатися на екрані. опис інтерфейсу в певний момент часу. єдиний обов'язковий метод процес приготування
  render() {
    // деструкторизація. підготовка інградієнту
    const { selectedSticker } = this.state;

    // виставляєш готову страву на стіл
    return (
      <>
        <Choice label={selectedSticker} />

        <ul className={css.list}>
          {stickersData.map((sticker, index) => (
            <Sticker key={index} item={sticker} onSelect={this.handleSelect} isSelected={selectedSticker === sticker.label} />
          ))}
        </ul>

      </>
    );
  };

};

export default StickerList;
