import dynamic from 'next/dynamic';
import { Tool } from '@/app/types/tool';
import {
  billSplitterMetadata,
  tipCalculatorMetadata,
  emiCalculatorMetadata,
  currencyConverterMetadata,
  passwordGeneratorMetadata,
  hashGeneratorMetadata,
  uuidGeneratorMetadata,
  jsonFormatterMetadata,
  base64EncoderMetadata,
  timestampConverterMetadata,
  regexTesterMetadata,
  colorConverterMetadata,
  unitConverterMetadata,
  ageCalculatorMetadata,
  percentageCalculatorMetadata,
  bmiCalculatorMetadata,
  qrCodeGeneratorMetadata,
  textCaseConverterMetadata,
  wordCounterMetadata,
  urlEncoderMetadata,
  textAnalyzerMetadata,
} from '@/app/lib/tool-registry';

// Dynamic imports for code splitting
// This ensures that tool code is only loaded when the tool is actually visited
// and not bundled into the main homepage or other pages.

export const tools: Tool[] = [
  { metadata: billSplitterMetadata, component: dynamic(() => import('@/app/tools/BillSplitter').then(mod => mod.BillSplitter)) },
  { metadata: tipCalculatorMetadata, component: dynamic(() => import('@/app/tools/TipCalculator').then(mod => mod.TipCalculator)) },
  { metadata: emiCalculatorMetadata, component: dynamic(() => import('@/app/tools/EMICalculator').then(mod => mod.EMICalculator)) },
  { metadata: currencyConverterMetadata, component: dynamic(() => import('@/app/tools/CurrencyConverter').then(mod => mod.CurrencyConverter)) },
  { metadata: passwordGeneratorMetadata, component: dynamic(() => import('@/app/tools/PasswordGenerator').then(mod => mod.PasswordGenerator)) },
  { metadata: hashGeneratorMetadata, component: dynamic(() => import('@/app/tools/HashGenerator').then(mod => mod.HashGenerator)) },
  { metadata: uuidGeneratorMetadata, component: dynamic(() => import('@/app/tools/UUIDGenerator').then(mod => mod.UUIDGenerator)) },
  { metadata: jsonFormatterMetadata, component: dynamic(() => import('@/app/tools/JSONFormatter').then(mod => mod.JSONFormatter)) },
  { metadata: base64EncoderMetadata, component: dynamic(() => import('@/app/tools/Base64Encoder').then(mod => mod.Base64Encoder)) },
  { metadata: timestampConverterMetadata, component: dynamic(() => import('@/app/tools/TimestampConverter').then(mod => mod.TimestampConverter)) },
  { metadata: regexTesterMetadata, component: dynamic(() => import('@/app/tools/RegexTester').then(mod => mod.RegexTester)) },
  { metadata: colorConverterMetadata, component: dynamic(() => import('@/app/tools/ColorConverter').then(mod => mod.ColorConverter)) },
  { metadata: unitConverterMetadata, component: dynamic(() => import('@/app/tools/UnitConverter').then(mod => mod.UnitConverter)) },
  { metadata: ageCalculatorMetadata, component: dynamic(() => import('@/app/tools/AgeCalculator').then(mod => mod.AgeCalculator)) },
  { metadata: percentageCalculatorMetadata, component: dynamic(() => import('@/app/tools/PercentageCalculator').then(mod => mod.PercentageCalculator)) },
  { metadata: bmiCalculatorMetadata, component: dynamic(() => import('@/app/tools/BMICalculator').then(mod => mod.BMICalculator)) },
  { metadata: qrCodeGeneratorMetadata, component: dynamic(() => import('@/app/tools/QRCodeGenerator').then(mod => mod.QRCodeGenerator)) },
  { metadata: textCaseConverterMetadata, component: dynamic(() => import('@/app/tools/TextCaseConverter').then(mod => mod.TextCaseConverter)) },
  { metadata: wordCounterMetadata, component: dynamic(() => import('@/app/tools/WordCounter').then(mod => mod.WordCounter)) },
  { metadata: urlEncoderMetadata, component: dynamic(() => import('@/app/tools/URLEncoder').then(mod => mod.URLEncoder)) },
  { metadata: textAnalyzerMetadata, component: dynamic(() => import('@/app/tools/TextAnalyzer').then(mod => mod.TextAnalyzer)) },
];

export function getToolBySlug(slug: string): Tool | undefined {
  return tools.find((tool) => tool.metadata.slug === slug);
}

export function getToolsByCategory(category: string): Tool[] {
  return tools.filter((tool) => tool.metadata.category === category);
}
