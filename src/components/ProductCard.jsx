import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import AddToCartButton from "./AddToCartButton.jsx";
import LikeButton from "./LikeButton.jsx";
import ImageModal from "./ImageModal.jsx";
import { useRecommendations } from "../context/RecommendationContext.jsx";

const ProductCard = ({
  id,
  name,
  price,
  originalPrice,
  discountPercent,
  isBestSeller,
  isSoldOut,
  weight,
  image,
  rating,
  reviews,
}) => {
  const [modalOpen, setModalOpen] = useState(false);
  const { trackInteraction } = useRecommendations();
  const navigate = useNavigate();
  const isCustomProduct = String(id) === "4";

  const openModal = (e) => { e.preventDefault(); setModalOpen(true); };
  const closeModal = () => setModalOpen(false);
  const handleCustomize = (e) => { e.preventDefault(); e.stopPropagation(); navigate("/custom-pack"); };

  return (
    <>
      <div className="w-full h-[340px] rounded-2xl bg-[#242424] border border-[#333] hover:border-[#D4AF37]/50 shadow-lg overflow-hidden flex flex-col group transition-all duration-300 hover:shadow-[0_0_20px_rgba(212,175,55,0.15)]">
        
        {/* TOP: Image Area */}
        <div className="relative h-[60%] w-full bg-[#111] overflow-hidden">
          
          {/* Badges */}
          <div className="absolute top-3 left-3 z-10 flex flex-col items-start gap-1">
            {discountPercent > 0 && !isSoldOut && (
              <span className="bg-[#D4AF37] text-black font-bold text-[10px] px-2 py-1 rounded-sm uppercase tracking-wide">
                {discountPercent}% OFF
              </span>
            )}
            {isBestSeller && !isSoldOut && (
              <span className="bg-white text-black font-bold text-[10px] px-2 py-1 rounded-sm uppercase tracking-wide">
                Best Seller
              </span>
            )}
            {isSoldOut && (
              <span className="bg-gray-600 text-white font-bold text-[10px] px-2 py-1 rounded-sm uppercase tracking-wide">
                Sold Out
              </span>
            )}
          </div>

          {/* Like Button */}
          <div className="absolute top-3 right-3 z-10">
            <div className="bg-[#1A1A1A]/80 backdrop-blur-sm rounded-full p-2 hover:bg-[#D4AF37] transition-colors cursor-pointer group/heart">
              <LikeButton product={{ id }} className="text-white group-hover/heart:text-black" />
            </div>
          </div>

          <Link to={isCustomProduct ? "/custom-pack" : `/product/${id}`} onClick={() => trackInteraction(id, "click")}>
            <img
              src={image}
              alt={name}
              loading="lazy"
              onClick={!isCustomProduct ? openModal : undefined}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-90 group-hover:opacity-100"
            />
          </Link>
        </div>

        {/* BOTTOM: Content Area */}
        <div className="flex-1 p-4 flex flex-col justify-between">
          <div>
            <div className="flex justify-between items-start mb-1">
              <h3 className="font-serif font-bold text-base text-white line-clamp-2 leading-snug pr-2">
                {name}
              </h3>
              <span className="text-xs text-gray-500 bg-[#333] px-1.5 py-0.5 rounded whitespace-nowrap">
                {weight}g
              </span>
            </div>
            
            {rating && (
              <div className="flex items-center gap-1 mb-2">
                <span className="text-[#D4AF37] text-xs">★</span>
                <span className="text-[10px] text-gray-400 font-medium">{rating} ({reviews})</span>
              </div>
            )}
            
            <div className="flex items-baseline gap-2">
              <span className="text-xl font-bold text-[#D4AF37]">₹{price}</span>
              {originalPrice > price && (
                <span className="text-xs text-gray-500 line-through">₹{originalPrice}</span>
              )}
            </div>
          </div>

          {/* Action Button */}
          <div className="mt-3">
            {isCustomProduct ? (
              <button
                onClick={handleCustomize}
                className="w-full border border-[#D4AF37] text-[#D4AF37] hover:bg-[#D4AF37] hover:text-black font-bold text-xs py-2.5 rounded uppercase tracking-wider transition-all"
              >
                Customize Blend
              </button>
            ) : (
              <AddToCartButton
                className="w-full !bg-[#D4AF37] hover:!bg-[#E5C558] !text-black !font-bold !text-xs !py-2.5 !rounded !shadow-none !uppercase !tracking-wider transition-all"
                product={{ id, name, price, rating, reviews, isSoldOut }}
                label={isSoldOut ? "Sold Out" : "Add to Cart"}
                disabled={isSoldOut}
              />
            )}
          </div>
        </div>
      </div>

      {modalOpen && <ImageModal image={image} name={name} onClose={closeModal} />}
    </>
  );
};

export default ProductCard;