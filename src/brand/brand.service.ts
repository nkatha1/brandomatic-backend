// src/brand/brand.service.ts
import { Injectable } from '@nestjs/common';
import axios from 'axios';

@Injectable()
export class BrandService {
  private hfApiKey = process.env.HF_API_KEY || '';

  async generateNames(industry: string, tone: string): Promise<string[]> {
    const prompt = `Generate 5 unique brand name ideas for a business in the "${industry}" industry.
The tone should be "${tone}". Make them catchy, short, and original.
Return just the names as a plain list.`;

    // Try Hugging Face if token present
    if (this.hfApiKey) {
      try {
        const res = await axios.post(
          'https://api-inference.huggingface.co/models/gpt2',

          { inputs: prompt },
          {
            headers: { Authorization: `Bearer ${this.hfApiKey}` },
            timeout: 20000, // 20s
          },
        );

        const data = res.data;
        let text = '';

        if (Array.isArray(data) && data[0]?.generated_text) {
          text = data[0].generated_text;
        } else if (data?.generated_text) {
          text = data.generated_text;
        } else if (typeof data === 'string') {
          text = data;
        } else {
          text = JSON.stringify(data);
        }

        const names = text
          .split('\n')
          .map((l) => l.trim().replace(/^\d+[\).\s-]*/, '')) // remove "1. " numbering
          .map((l) => l.replace(/["']/g, '').trim())
          .filter((l) => l.length > 0)
          .slice(0, 5);

        if (names.length > 0) return names;
        // otherwise fall through to fallback
      } catch (err: any) {
        console.error(
          'Hugging Face API Error:',
          err.response?.data ?? err.message ?? err,
        );
        // fall through to fallback
      }
    } else {
      console.warn('HF_API_KEY not set — using fallback generator.');
    }

    // Fallback generator (always returns 5)
    const prefixes = [
      'Nova','Bright','Echo','Pure','Vibe','Spark','Urban','Blue','Green','True','Bold','Craft','Fresh','Prime',
    ];
    const suffixes = [
      'ly','io','ify','works','lab','scape','haus','mint','matic','hub','nest','rise','bean','forge',
    ];

    const shortIndustry = (industry || 'brand').split(/\s+/)[0].slice(0, 4).toLowerCase();
    const shortTone = (tone || 'creative').split(/\s+/)[0].slice(0, 4).toLowerCase();

    const rand = (seed: number) => Math.abs(Math.sin(seed) * 10000) % 1;
    const out: string[] = [];
    let i = 1;
    while (out.length < 5) {
      // deterministic-ish mix using i, industry and tone
      const p = prefixes[(Math.floor(rand(i + shortIndustry.length) * prefixes.length))];
      const s = suffixes[(Math.floor(rand(i + shortTone.length) * suffixes.length))];
      const name = `${p}${s}`;
      if (!out.includes(name)) out.push(name);
      i++;
    }

    return out;
  }
}