import React from 'react';

export interface StatItem {
  label: string;
  value: string;
  subValue?: string;
  isGreen?: boolean;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface FeatureItem {
  title: string;
  description: string;
  icon: React.ReactNode;
}

export interface StepItem {
  number: string;
  title: string;
  description: string;
}

export interface AudienceItem {
  text: string;
  isPro: boolean;
}