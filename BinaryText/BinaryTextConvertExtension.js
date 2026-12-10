// Made by TakonExplorer
// Convert between text and binary
// V0.whatever
// May do ternary if possible and want to
// My JavaScript knowledge is low so this was build via TurboWarp Docs, Stack Overflow, Techie Delight, and xjavascript.com
// Goal was functionality, not reputation, may recode later
(function(Scratch) {
	'use strict';

	class TEBitTxtConvert {
		getInfo()  {
			return {
				id: 'tebittxt',
				name: 'BinaryText',
				blocks: [
					{
						// To make it text
						opcode: 'totxt',
						blockType: Scratch.BlockType.REPORTER,
						text: '[BYTE] converted to text(NO SEPARATE BYTES!)',
						arguments: {
							BYTE: {
								type: Scratch.ArgumentType.NUMBER,
								defaultValue: '010010000110010101101100011011000110111100100000010101110110111101110010011011000110010000100001'
							}
						}
					},
					{
						// To make it binary with the bytes smashed together
						opcode: 'tobit',
						blockType: Scratch.BlockType.REPORTER,
						text: '[TXT] converted to binary',
						arguments: {
							TXT: {
								type: Scratch.ArgumentType.STRING,
								defaultValue: 'Hello World!'
							}
						}
					},
					{
						// In case for some reason the bytes need to be split up
						// Use JSON to get a different delimiter if you need it
						// or edit the extension if you must
						opcode: 'tobitsep',
						blockType: Scratch.BlockType.REPORTER,
						text: '[TXT] converted to binary w/ separated bytes',
						arguments: {
							TXT: {
								type: Scratch.ArgumentType.STRING,
								defaultValue: 'Hello World!'
							}
						}
					}
				]
			};
		}
		
		totxt(args) {
			const binaryDat = Scratch.Cast.toString(args.BYTE).replace(/\s+/g);
			const byteDat = binaryDat.match(/.{1,8}/g) || [];
			return byteDat
				.map(byte => String.fromCharCode(parseInt(byte, 2)))
				.join('');
		}
		
		tobit(args) {
			const textDat = args.TXT
			return textDat.replace(/./g, function(char) {
				return char.charCodeAt(0).toString(2).padStart(8, '0')
			})
		}
		
		tobitsep(args) {
			const textDat = args.TXT
			return Array.from(textDat)
				.map(char => char.charCodeAt(0).toString(2).padStart(8, '0'))
				.join(' ');
		}
	}
	
	Scratch.extensions.register(new TEBitTxtConvert());
})(Scratch);
