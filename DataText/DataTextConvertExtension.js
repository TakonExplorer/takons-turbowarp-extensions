// Made by TakonExplorer
// Convert between dataURL Base64 and text
// V0.whatever
// Goal was functionality, not reputation, may recode later
(function(Scratch) {
	'use strict';

	class TEDataTxtConvert {
		getInfo() {
			return{
				id: 'tedatatxt',
				name: 'DataText',
				blocks: [
					{
						// To make dataURL Base64 into text
						opcode: 'totxt',
						blockType: Scratch.BlockType.REPORTER,
						text: '[DATA] converted to text',
						arguments: {
							DATA: {
								type: Scratch.ArgumentType.STRING,
								defaultValue: 'SGVsbG8gV29ybGQh'
							}
						}
					},
					{
						// To make text into dataURL base64
						opcode: 'todata',
						blockType: Scratch.BlockType.REPORTER,
						text: '[TXT] converted to data64',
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
			const dataDat = args.DATA
			return atob(dataDat)
		}

		todata(args) {
			const txtDat = args.TXT
			return btoa(txtDat)
		}
	}

	Scratch.extensions.register(new TEDataTxtConvert());
})(Scratch);