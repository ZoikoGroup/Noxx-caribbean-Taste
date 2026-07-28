'use client';

import React, { useState } from 'react';

interface RecipeCard {
  id: number;
  time: string;
  servings: string;
  difficulty: string;
  title: React.ReactNode;
  description: string;
  gradient: string;
}

const recipes: RecipeCard[] = [
  {
    id: 1,
    time: '45 MIN',
    servings: 'SERVES 4',
    difficulty: 'EASY',
    title: (
      <>
        <span className="text-teal-950 font-semibold">Classic </span>
        <span className="text-red-600 font-normal">jerk chicken</span>
        <span className="text-teal-950 font-semibold"> with rice & peas</span>
      </>
    ),
    description:
      'Marinate overnight in jerk sauce, then grill or roast. Serve over coconut rice with kidney beans.',
    gradient: 'from-red-700 to-red-600',
  },
  {
    id: 2,
    time: '30 MIN',
    servings: 'SERVES 6',
    difficulty: 'EASY',
    title: (
      <>
        <span className="text-teal-950 font-semibold">Sticky jerk wings </span>
        <span className="text-red-600 font-normal">for game night</span>
      </>
    ),
    description:
      'Crispy wings with a sticky jerk-pineapple glaze. Crowd-pleaser, ready in under 30 minutes.',
    gradient: 'from-orange-400 to-amber-600',
  },
  {
    id: 3,
    time: '25 MIN',
    servings: 'SERVES 4',
    difficulty: 'EASY',
    title: (
      <>
        <span className="text-teal-950 font-semibold">Caribbean </span>
        <span className="text-red-600 font-normal">rice bowl</span>
        <span className="text-teal-950 font-semibold"> with grilled shrimp</span>
      </>
    ),
    description:
      'Quick weeknight dinner. Grilled jerk-shrimp on coconut rice, with mango salsa and lime.',
    gradient: 'from-teal-900 to-teal-950',
  },
];

export default function RecipesSection() {
  const [addedKits, setAddedKits] = useState<Record<number, boolean>>({});
  const [addedAll, setAddedAll] = useState(false);

  const handleAddKit = (id: number) => {
    setAddedKits((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleAddAllKits = () => {
    const nextState = !addedAll;
    setAddedAll(nextState);
    setAddedKits({
      1: nextState,
      2: nextState,
      3: nextState,
    });
  };

  return (
    <section className="w-full bg-stone-50 py-16 px-4 sm:px-6 lg:px-12">
      <div className="mx-auto max-w-7xl">
        {/* Header Row */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <span className="text-red-600 text-xl font-normal font-['Fraunces'] leading-5 block mb-2">
              Recipes that use this
            </span>
            <h2 className="text-3xl sm:text-4xl font-normal font-['Fraunces'] leading-tight">
              <span className="text-teal-950">Three tested dishes — </span>
              <span className="text-red-600">add<br className="hidden sm:inline" /> ingredients </span>
              <span className="text-teal-950">in one tap.</span>
            </h2>
          </div>

          {/* Action Header Button */}
          <button
            type="button"
            onClick={handleAddAllKits}
            className="inline-flex items-center gap-3 bg-white border border-teal-950 rounded-full px-5 py-3 hover:bg-stone-100 transition-colors cursor-pointer shrink-0 self-start md:self-auto"
          >
            <span className="text-teal-950 text-xs font-semibold font-['Plus_Jakarta_Sans']">
              {addedAll ? 'All kits added' : 'Add all 3 ingredient kits'}
            </span>
            <span className="bg-rose-50 text-red-600 text-[10px] font-bold font-['Plus_Jakarta_Sans'] uppercase tracking-wide px-2 py-0.5 rounded-xs">
              Save 18%
            </span>
          </button>
        </div>

        {/* Recipe Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {recipes.map((recipe) => (
            <div
              key={recipe.id}
              className="bg-white rounded-2xl border border-stone-300 overflow-hidden flex flex-col hover:shadow-lg transition-shadow"
            >
              {/* Card Banner Header */}
              <div
                className={`relative h-64 w-full bg-gradient-to-br ${recipe.gradient} p-4 flex flex-col justify-between`}
              >
                {/* Time & Difficulty Badge */}
                <div className="self-start bg-white rounded-full px-3 py-1">
                  <span className="text-teal-950 text-[9.5px] font-bold font-['JetBrains_Mono'] uppercase tracking-wider">
                    ⏱ {recipe.time.toLowerCase()} · {recipe.difficulty.toLowerCase()}
                  </span>
                </div>

                {/* Uses Product Floating Badge */}
                <div className="self-end inline-flex items-center gap-2 bg-teal-950/90 backdrop-blur-xs rounded-full px-3 py-1.5 shadow-sm">
                  <span className="size-3.5 bg-red-500 rounded-md shadow-[0px_0px_6px_0px_rgba(252,93,57,0.60)]" />
                  <span className="text-orange-50 text-xs font-semibold font-['Plus_Jakarta_Sans']">
                    Uses this product
                  </span>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-6 flex flex-col flex-1 justify-between">
                <div>
                  {/* Meta Details Row */}
                  <div className="flex items-center gap-2 text-red-600 text-[9.5px] font-bold font-['JetBrains_Mono'] uppercase tracking-wider mb-3">
                    <span>◆</span>
                    <span>{recipe.time}</span>
                    <span>◆</span>
                    <span>{recipe.servings}</span>
                    <span>◆</span>
                    <span>{recipe.difficulty}</span>
                  </div>

                  {/* Recipe Title */}
                  <h3 className="text-xl font-['Fraunces'] leading-snug mb-3">
                    {recipe.title}
                  </h3>

                  {/* Recipe Description */}
                  <p className="text-gray-600 text-sm font-normal font-['Plus_Jakarta_Sans'] leading-relaxed mb-6">
                    {recipe.description}
                  </p>
                </div>

                {/* Card Action Footer */}
                <div className="pt-4 border-t border-stone-300 flex items-center justify-between mt-auto">
                  <button
                    type="button"
                    onClick={() => handleAddKit(recipe.id)}
                    className={`rounded-full px-4 py-2 text-xs font-semibold font-['Plus_Jakarta_Sans'] transition-colors cursor-pointer ${
                      addedKits[recipe.id]
                        ? 'bg-teal-950 text-white'
                        : 'bg-orange-100 hover:bg-orange-200 text-teal-950'
                    }`}
                  >
                    {addedKits[recipe.id] ? '✓ Kit Added' : '+ Add ingredients'}
                  </button>

                  <a
                    href="#recipe-details"
                    className="text-teal-950 text-xs font-semibold font-['Plus_Jakarta_Sans'] hover:underline"
                  >
                    View recipe →
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}