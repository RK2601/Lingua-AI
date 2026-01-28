
export class CalculationUtils {
  static analyzeComplexity(text: string): number {
    const sentences = text.split(/[.!?]+/).filter(s => s.trim().length > 0);
    const avgWordsPerSentence = text.split(' ').length / sentences.length;
    const complexWords = text.split(' ').filter(word => word.length > 6).length;
    const complexityRatio = complexWords / text.split(' ').length;
    
    return Math.min(12, (avgWordsPerSentence / 15) * 6 + (complexityRatio * 6) + 3);
  }

  static analyzeCoherence(text: string): number {
    const connectors = ['however', 'therefore', 'moreover', 'furthermore', 'in addition', 'on the other hand', 'consequently'];
    const connectorCount = connectors.filter(c => text.toLowerCase().includes(c)).length;
    const sentences = text.split(/[.!?]+/).filter(s => s.trim().length > 0);
    
    return Math.min(12, Math.floor((connectorCount / sentences.length) * 15 + 7));
  }

  static calculateFluency(wordCount: number, text: string): number {
    const repetitions = this.countRepetitions(text);
    const hesitations = (text.match(/\b(um|uh|er|ah)\b/gi) || []).length;
    
    let score = 9;
    if (wordCount < 50) score -= 3;
    if (repetitions > 3) score -= 2;
    if (hesitations > 5) score -= 1;
    
    return Math.max(3, Math.min(12, score));
  }

  static calculateVocabulary(text: string): number {
    const words = text.toLowerCase().split(' ').filter(w => w.length > 2);
    const uniqueWords = new Set(words);
    const lexicalDiversity = uniqueWords.size / words.length;
    const advancedWords = words.filter(word => word.length > 7).length;
    
    const score = Math.floor(lexicalDiversity * 8 + (advancedWords / words.length) * 8 + 4);
    return Math.min(12, Math.max(3, score));
  }

  static calculateGrammar(text: string): number {
    const sentences = text.split(/[.!?]+/).filter(s => s.trim().length > 0);
    let errors = 0;
    
    sentences.forEach(sentence => {
      if (sentence.trim().length > 0) {
        if (!sentence.trim().charAt(0).match(/[A-Z]/)) errors++;
        if (sentence.includes(' i ') && !sentence.includes(' I ')) errors++;
      }
    });
    
    return Math.max(3, Math.min(12, 11 - errors));
  }

  static calculateTaskFulfillment(text: string, questionType: string): number {
    const wordCount = text.split(' ').length;
    let score = 9;
    
    if (wordCount < 30) score -= 3;
    if (questionType === 'advice' && !text.toLowerCase().includes('should')) score -= 1;
    if (questionType === 'experience' && !text.toLowerCase().includes('when')) score -= 1;
    
    return Math.max(3, Math.min(12, score));
  }

  static calculateContentScore(text: string, wordCount: number): number {
    let score = 8;
    if (wordCount < 150) score -= 2;
    if (wordCount > 300) score += 1;
    const ideas = text.split(/\n\n|\. [A-Z]/).length;
    if (ideas < 3) score -= 1;
    return Math.max(3, Math.min(12, score));
  }

  static calculateOrganization(text: string, sentences: string[]): number {
    const paragraphs = text.split(/\n\n/).filter(p => p.trim().length > 0);
    let score = 8;
    if (paragraphs.length < 3) score -= 2;
    if (paragraphs.length > 5) score += 1;
    
    const connectors = ['however', 'therefore', 'moreover', 'furthermore', 'in addition', 'on the other hand', 'consequently'];
    const connectorCount = connectors.filter(c => text.toLowerCase().includes(c)).length;
    if (connectorCount > 2) score += 1;
    
    return Math.max(3, Math.min(12, score));
  }

  static countRepetitions(text: string): number {
    const words = text.toLowerCase().split(' ');
    const wordCount: { [key: string]: number } = {};
    
    words.forEach(word => {
      if (word.length > 3) {
        wordCount[word] = (wordCount[word] || 0) + 1;
      }
    });
    
    return Object.values(wordCount).filter(count => count > 2).length;
  }
}
