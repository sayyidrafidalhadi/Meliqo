import type { Track, Category } from '../types/content';

export type HomeStackParamList = {
  HomeMain: undefined;
  Search: undefined;
  Library: undefined;
  Premium: undefined;
  Player: { track?: Track };
  HalalStandard: undefined;
  CategoryDetail: { category: Category };
  SearchTab: undefined;
};

export type TabParamList = {
  HomeTab: undefined;
  SearchTab: undefined;
  LibraryTab: undefined;
  PremiumTab: undefined;
};
