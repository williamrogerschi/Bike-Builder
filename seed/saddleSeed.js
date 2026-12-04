const db = require('../db/index')
const { Saddle, Levels } = require('../models/Index.js')

// db.on('error', console.error.bind(console, 'MongoDB connection error:'))

const saddleSeed = async () => {
	try {
		const pro = await Levels.findOne({ name: 'Pro' })
		const intermediate = await Levels.findOne({ name: 'Intermediate' })
		const entry = await Levels.findOne({ name: 'Entry' })

		const bikeSaddles = [
			{
				name: 'SLR Boost 3D Kit Carbonio Superflow',
				brand: 'Sell Italia',
				description:
					'Improve your road cycling performance with the Hi-Tech Carbon rails of the 3D printed SLR Boost 3D Kit Carbonio Superflow.',
				color: 'Black',
				image:
					'https://cdn11.bigcommerce.com/s-ubg9970srq/images/stencil/1280x1280/products/208/2209/041A924RCA011_SLR_BOOST_3D_KIT_CARBONIO_SUPERFLOW_L_L3_THREE_QUARTER__66617.1681310787.jpg?c=1',
				level: [pro._id],
				price: '$480',
			},
			{
				name: 'Vento Argo 00 Adaptive',
				brand: `Fi'zi:k`,
				description:
					'Our short-nose performance cycling racing saddle featuring 3D-printed padding for zonal cushioning comfort across the entire surface and full-carbon shell and rails to save weight without sacrificing support.',
				color: 'Black',
				image:
					'https://cdn.shopify.com/s/files/1/0894/7918/4726/files/78912219e70a708816a02e2e775f2e5f99a8778e_77F1D00A0P003_VARGO00AA0P002_1_fizik_1_vento_argo_adaptive_00_140_road_cycling_short_nose_saddl.jpg?v=1796029924',
				level: [pro._id],
				price: '$400',
			},
			{
				name: 'Antares R3 Versus EVO',
				brand: `Fi'zi:k`,
				description:
					'A comfortable road bike saddle for riders who want a medium saddle profile and a pressure relief channel.',
				color: 'Black',
				image:
					'https://www.jensonusa.com/cdn-cgi/image/width=1000,quality=70,format=auto,fit=contain/globalassets/product-images---all-assets/fizik/sa176a36-black.jpg',
				level: [intermediate._id],
				price: '$150',
			},
			{
				name: 'Model X',
				brand: 'Selle Italia',
				description: `Designed with our future in mind, the Model X is made with an entirely green process that doesn't compromise on quality or performance.`,
				color: 'Black',
				image:
					'https://cdn.shopify.com/s/files/1/0568/3065/6691/files/model-x-superflow-saddle-black-145mm-wide-1259076264.jpg?v=1789634362',
				level: [entry._id],
				price: '$50',
			},
		]

		const createAndSaveSaddle = async (saddle) => {
			try {
				const newSaddle = new Saddle(saddle)
				console.log(newSaddle)
				await newSaddle.save()
			} catch (error) {
				console.error('Error saving saddles:', error)
			}
		}

		for (const saddle of bikeSaddles) {
			await createAndSaveSaddle(saddle)
		}

		console.log('Saddle seeding completed')
	} catch (error) {
		console.error('Error seeding saddles:', error)
	}
}

module.exports = { saddleSeed }
