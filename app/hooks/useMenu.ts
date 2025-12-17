import { useState } from 'react';

export const useMenu = () => {
  const [selectedIngredients, setSelectedIngredients] = useState<string[]>([]);
  const [showMenu, setShowMenu] = useState(false);

  const handleGenerateMenu = (ingredients: string[]) => {
    setSelectedIngredients(ingredients);
    setShowMenu(true);
  };

  const handleBackToSelection = () => {
    setShowMenu(false);
  };

  return {
    selectedIngredients,
    showMenu,
    handleGenerateMenu,
    handleBackToSelection,
  };
};
