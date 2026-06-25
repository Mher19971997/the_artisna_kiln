'use client';

import { setErrors, setPaymentMethod, updateCardData, updateFormData } from '@/src/store/checkout';
import { RootState } from '@/src/store/store';
import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import FloatingLeaf from '../Animation/animation';

interface TileOrderSummaryProps {
  subtotal: number;
}

interface FormData {
  customerName: string;
  phone: string;
  email: string;
  address: string;
  notes: string;
}

interface CardData {
  number: string;
  expiration: string;
  cvv: string;
}

type FieldErrors = Record<string, string>;


const validateRequired = (value: string): string =>
  value.trim() ? '' : 'Обязательное поле';

const validatePhone = (value: string): string => {
  if (!value.trim()) return 'Обязательное поле';
  const phoneRegex = /^[+\d][\d\s\-()]{5,}$/;
  return phoneRegex.test(value.trim()) ? '' : 'Некорректный номер телефона';
};

const validateEmail = (value: string): string => {
  if (!value.trim()) return 'Обязательное поле';
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(value.trim()) ? '' : 'Некорректный email';
};

const luhnCheck = (digits: string): boolean => {
  let sum = 0;
  let shouldDouble = false;
  for (let i = digits.length - 1; i >= 0; i--) {
    let digit = parseInt(digits[i], 10);
    if (shouldDouble) {
      digit *= 2;
      if (digit > 9) digit -= 9;
    }
    sum += digit;
    shouldDouble = !shouldDouble;
  }
  return sum % 10 === 0;
};

const validateCardNumber = (rawValue: string): string => {
  const digits = rawValue.replace(/\D/g, '');
  if (!digits) return 'Обязательное поле';
  if (digits.length < 13 || digits.length > 19) return 'Неверная длина номера карты';
  return luhnCheck(digits) ? '' : 'Неверный номер карты';
};

const validateExpiration = (value: string): string => {
  const match = value.match(/^(\d{2})\/(\d{2})$/);
  if (!match) return 'Обязательное поле';
  const month = parseInt(match[1], 10);
  const year = parseInt(match[2], 10) + 2000;
  if (month < 1 || month > 12) return 'Неверный месяц';
  const now = new Date();
  const expiry = new Date(year, month, 0); // последний день месяца
  if (expiry < now) return 'Карта просрочена';
  return '';
};

const validateCvv = (value: string): string => {
  if (!value) return 'Обязательное поле';
  return value.length >= 3 ? '' : 'Минимум 3 цифры';
};

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="text-red-600 text-[9px] font-bold normal-case tracking-normal mt-0.5">
      {message}
    </p>
  );
}

export default function TileOrderSummary({ subtotal }: TileOrderSummaryProps) {
  const dispatch = useDispatch();
  const { formData, cardData, paymentMethod, errors } = useSelector((state: RootState) => state.checkout);

  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [orderPlaced, setOrderPlaced] = useState(false);

  const shipping = subtotal > 500 || subtotal === 0 ? 0 : 25.0;
  const grandTotal = subtotal + shipping;

  const fieldValidators: Record<string, (v: string) => string> = {
    customerName: validateRequired,
    phone: validatePhone,
    email: validateEmail,
    address: validateRequired,
    notes: () => '',
  };

  const handleFieldChange = (field: keyof typeof formData) => (e: React.ChangeEvent<HTMLInputElement>) => {
    dispatch(updateFormData({ [field]: e.target.value }));
    setOrderPlaced(false);
  };

  const handleFieldBlur = (field: keyof typeof formData) => () => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    const error = fieldValidators[field](formData[field]);
    dispatch(setErrors({ ...errors, [field]: error }));
  };

  // --- Обработчики полей карты ---

  const handleCardNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const digits = e.target.value.replace(/\D/g, '').slice(0, 16);
    const formatted = digits.replace(/(.{4})/g, '$1 ').trim();
    dispatch(updateCardData({ number: formatted }));
    setOrderPlaced(false);
  };

  const handleExpirationChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = e.target.value.replace(/\D/g, '').slice(0, 4);
    if (value.length >= 3) value = `${value.slice(0, 2)}/${value.slice(2)}`;
    dispatch(updateCardData({ expiration: value }));
  };

  const handleCvvChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    dispatch(updateCardData({ cvv: e.target.value.replace(/\D/g, '').slice(0, 4) }));
  };

  const handleCardFieldBlur = (field: keyof typeof cardData) => () => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    const value = cardData[field];
    const validator = field === 'number' ? validateCardNumber : field === 'expiration' ? validateExpiration : validateCvv;
    dispatch(setErrors({ ...errors, [field === 'number' ? 'cardNumber' : field]: validator(value) }));
  };

  const selectNonCardMethod = (method: 'paypal' | 'apple' | 'bank') => {
    dispatch(setPaymentMethod(method));
    dispatch(setErrors({ ...errors, cardNumber: '', expiration: '', cvv: '' }));
  };

  const handleSubmit = () => {
    const newErrors: Record<string, string> = {
      customerName: validateRequired(formData.customerName),
      phone: validatePhone(formData.phone),
      email: validateEmail(formData.email),
      address: validateRequired(formData.address),
    };

    if (paymentMethod === 'card') {
      newErrors.cardNumber = validateCardNumber(cardData.number);
      newErrors.expiration = validateExpiration(cardData.expiration);
      newErrors.cvv = validateCvv(cardData.cvv);
    }

    dispatch(setErrors(newErrors));
    if (!Object.values(newErrors).some(Boolean)) setOrderPlaced(true);
  };
  return (
    <div className="text-black font-sans select-none w-full max-w-[450px] mx-auto p-2">
      <FloatingLeaf
        imgSrc="../image.png"
        delay={1.5}
        className="absolute top-50 right-0 w-72 rotate-[150deg] scale-x-[-1]"
      />
      <div className="flex items-stretch h-10">
        <div className="bg-[#E6DBC4] border-1 border-b-0 border-black px-4 flex items-center justify-center font-black text-lg uppercase tracking-wide rounded-t-lg">
          ORDER SUMMARY
        </div>
        <div className="flex-1 border-b-1 border-black" />
      </div>

      <div className="pt-4 space-y-4">

        <div className="space-y-4 text-[11px] font-black uppercase tracking-wider text-black">

          <div>
            <div className="flex items-end w-full">
              <span className="whitespace-nowrap pr-2">CUSTOMER NAME:</span>
              <input
                type="text"
                value={formData.customerName}
                onChange={handleFieldChange('customerName')}
                onBlur={handleFieldBlur('customerName')}
                className={`flex-1 bg-transparent border-b-1 focus:outline-none font-mono font-bold px-1 text-xs pb-0.5 ${errors.customerName ? 'border-red-600' : 'border-black'
                  }`}
              />
            </div>
            <FieldError message={errors.customerName} />
          </div>

          <div>
            <div className="flex items-end flex-1">
              <span className="whitespace-nowrap pr-2">PHONE:</span>
              <input
                type="text"
                value={formData.phone}
                onChange={handleFieldChange('phone')}
                onBlur={handleFieldBlur('phone')}
                className={`flex-1 bg-transparent border-b-1 focus:outline-none font-mono font-bold px-1 text-xs pb-0.5 ${errors.phone ? 'border-red-600' : 'border-black'
                  }`}
              />
            </div>
            <FieldError message={errors.phone} />
          </div>

          <div>
            <div className="flex items-end flex-1">
              <span className="whitespace-nowrap pr-2">EMAIL:</span>
              <input
                type="email"
                value={formData.email}
                onChange={handleFieldChange('email')}
                onBlur={handleFieldBlur('email')}
                className={`flex-1 bg-transparent border-b-1 focus:outline-none font-mono font-bold px-1 text-xs pb-0.5 ${errors.email ? 'border-red-600' : 'border-black'
                  }`}
              />
            </div>
            <FieldError message={errors.email} />
          </div>

          <div>
            <div className="flex items-end w-full">
              <span className="whitespace-nowrap pr-2">SHIPPING ADDRESS:</span>
              <input
                type="text"
                value={formData.address}
                onChange={handleFieldChange('address')}
                onBlur={handleFieldBlur('address')}
                className={`flex-1 bg-transparent border-b-1 focus:outline-none font-mono font-bold px-1 text-xs pb-0.5 ${errors.address ? 'border-red-600' : 'border-black'
                  }`}
              />
            </div>
            <FieldError message={errors.address} />
          </div>

          <div className="flex items-end w-full">
            <span className="whitespace-nowrap pr-2">PROJECT NOTES:</span>
            <input
              type="projectNotes"
              value={formData.notes}
              onChange={handleFieldChange('notes')}
              className="flex-1 bg-transparent border-b-1 border-black focus:outline-none font-mono font-bold px-1 text-xs pb-0.5"
            />
          </div>
        </div>

        <div className="w-full h-[1px] bg-black my-8" />

        <div className="font-mono text-xs md:text-sm font-black space-y-1.5 text-right uppercase tracking-wider pr-1">
          <div className="flex justify-end items-center gap-1">
            <span>SUBTOTAL:</span>
            <span className="inline-block min-w-[110px]">
              [$<span className="font-bold">{subtotal.toFixed(2)}</span>]
            </span>
          </div>
          <div className="flex justify-end items-center gap-1">
            <span>SHIPPING:</span>
            <span className="inline-block min-w-[110px]">
              [$<span className="font-bold">{shipping.toFixed(2)}</span>]
            </span>
          </div>
          <div className="flex justify-end items-center gap-1 text-sm md:text-base font-black">
            <span>GRAND TOTAL:</span>
            <span className="inline-block min-w-[110px]">
              [$<span className="font-extrabold">{grandTotal.toFixed(2)}</span>]
            </span>
          </div>
        </div>

        <div className="space-y-3 pt-2">
          <div className="inline-block border border-black bg-[#E6DBC4] px-2 py-0.5 text-[10px] font-black uppercase tracking-wider rounded-sm">
            SELECT PAYMENT METHOD:
          </div>

          <div className="flex flex-wrap items-center gap-6 text-[11px] font-black uppercase tracking-wide pl-1">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="radio"
                name="payment"
                checked={paymentMethod === 'card'}
                onChange={() => setPaymentMethod('card')}
                className="sr-only"
              />
              <span className="w-4 h-4 rounded-full border-1 border-black flex items-center justify-center bg-white p-[2px]">
                <span className={`w-full h-full rounded-full transition-all ${paymentMethod === 'card' ? 'bg-black' : 'bg-transparent'}`} />
              </span>
              CREDIT/DEBIT CARD
            </label>

            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="radio"
                name="payment"
                checked={paymentMethod === 'paypal'}
                onChange={() => selectNonCardMethod('paypal')}
                className="sr-only"
              />
              <span className="w-4 h-4 rounded-full border-1 border-black flex items-center justify-center bg-white p-[2px]">
                <span className={`w-full h-full rounded-full transition-all ${paymentMethod === 'paypal' ? 'bg-black' : 'bg-transparent'}`} />
              </span>
              <span className="flex items-center gap-1">
                <span className="text-blue-800 italic font-serif lowercase font-bold text-xs">pay</span>
                <span className="text-cyan-600 italic font-serif lowercase font-bold text-xs -ml-1">pal</span>
              </span>
            </label>
          </div>

          <div className={`border-1 border-black bg-[#EFE6D5] p-3.5 space-y-3 rounded-lg shadow-sm transition-all ${paymentMethod === 'card' ? 'block' : 'hidden'}`}>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="w-4 h-4 rounded-full border-1 border-black flex items-center justify-center bg-white p-[2px]">
                  <span className="w-full h-full rounded-full bg-black" />
                </span>

                <div className="border border-black bg-white px-1.5 py-0.5 text-[10px] font-serif tracking-tighter text-blue-900 font-bold leading-none rounded-sm">VISA</div>
                <div className="border border-black bg-white px-1.5 py-0.5 flex gap-0.5 items-center justify-center h-[18px] rounded-sm">
                  <div className="w-2.5 h-2.5 rounded-full bg-red-500 mix-blend-multiply" />
                  <div className="w-2.5 h-2.5 rounded-full bg-amber-500 mix-blend-multiply -ml-1.5" />
                </div>
              </div>
            </div>

            <div className="space-y-1">
              <label className="block text-[9px] font-black uppercase text-stone-700">CARD NUMBER</label>
              <input
                type="text"
                inputMode="numeric"
                maxLength={19}
                value={cardData.number}
                onChange={handleCardNumberChange}
                onBlur={handleCardFieldBlur('number')}
                className={`w-full bg-white border-1 px-2 py-1.5 font-mono text-sm tracking-widest focus:outline-none rounded-md ${errors.cardNumber ? 'border-red-600' : 'border-black'
                  }`}
                placeholder="1234 4556 7723 8990"
              />
              <FieldError message={errors.cardNumber} />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1">
                <input
                  type="text"
                  inputMode="numeric"
                  maxLength={5}
                  value={cardData.expiration}
                  onChange={handleExpirationChange}
                  onBlur={handleCardFieldBlur('expiration')}
                  className={`w-full bg-white border-1 px-2 py-1.5 font-mono text-xs focus:outline-none text-stone-700 rounded-md ${errors.expiration ? 'border-red-600' : 'border-black'
                    }`}
                  placeholder="MM/YY"
                />
                <FieldError message={errors.expiration} />
              </div>
              <div className="space-y-1">
                <input
                  type="text"
                  inputMode="numeric"
                  maxLength={4}
                  value={cardData.cvv}
                  onChange={handleCvvChange}
                  onBlur={handleCardFieldBlur('cvv')}
                  className={`w-full bg-white border-1 px-2 py-1.5 font-mono text-xs focus:outline-none text-stone-700 rounded-md ${errors.cvv ? 'border-red-600' : 'border-black'
                    }`}
                  placeholder="CVV"
                />
                <FieldError message={errors.cvv} />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 text-center text-[10px] font-black uppercase tracking-wider">

            <div
              onClick={() => selectNonCardMethod('apple')}
              className={`border-1 border-black p-3 flex flex-col items-center justify-center gap-2 cursor-pointer transition-all bg-[#FAF3E3] rounded-lg ${paymentMethod === 'apple' ? 'ring-2 ring-stone-600 bg-[#E6DBC4]' : ''}`}
            >
              <div className="flex items-center gap-1.5 self-start">
                <span className="w-3.5 h-3.5 rounded-full border-1 border-black flex items-center justify-center bg-white p-[2px]">
                  <span className={`w-full h-full rounded-full ${paymentMethod === 'apple' ? 'bg-black' : 'bg-transparent'}`} />
                </span>
                <span className="text-sm -mt-1"></span>
                <span className="text-xs font-bold font-sans">Pay</span>
              </div>
              <span className="text-[9px] text-stone-600 block mt-1">APPLE PAY</span>
            </div>

            <div
              onClick={() => selectNonCardMethod('bank')}
              className={`border-1 border-black p-3 flex flex-col items-center justify-center gap-2 cursor-pointer transition-all bg-[#FAF3E3] rounded-lg ${paymentMethod === 'bank' ? 'ring-2 ring-stone-600 bg-[#E6DBC4]' : ''}`}
            >
              <div className="flex items-center gap-1.5 self-start">
                <span className="w-3.5 h-3.5 rounded-full border-1 border-black flex items-center justify-center bg-white p-[2px]">
                  <span className={`w-full h-full rounded-full ${paymentMethod === 'bank' ? 'bg-black' : 'bg-transparent'}`} />
                </span>
                <svg viewBox="0 0 100 80" className="w-5 h-4 text-[#3A5343] fill-current">
                  <path d="M50,0 L100,25 L0,25 Z M10,30 H20 V70 H10 Z M30,30 H40 V70 H30 Z M50,30 H60 V70 H50 Z M70,30 H80 V70 H70 Z M90,30 H100 V70 H90 Z M0,75 H100 V85 H0 Z" stroke="black" strokeWidth="2" />
                </svg>
              </div>
              <span className="text-[9px] text-stone-600 block mt-1">BANK TRANSFER</span>
            </div>
          </div>

        </div>

        {orderPlaced && (
          <div className="border-1 border-green-700 bg-green-50 text-green-800 text-[10px] font-black uppercase tracking-wider px-3 py-2 rounded-md text-center">
            ORDER PLACED SUCCESSFULLY
          </div>
        )}

        <button
          type="button"
          onClick={handleSubmit}
          className="w-full mt-4 bg-[#3B4E67] hover:bg-[#2C3B4E] text-white font-black py-3.5 px-4 border-1 border-black text-sm uppercase tracking-widest transition-transform shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] active:translate-x-[1px] active:translate-y-[1px] active:shadow-none rounded-xl"
        >
          PLACE SECURE ORDER
        </button>
      </div>
    </div>
  );
}