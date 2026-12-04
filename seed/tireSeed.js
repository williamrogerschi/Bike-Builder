const db = require('../db/index')
const { Tires, Levels } = require('../models/Index.js')

// db.on('error', console.error.bind(console, 'MongoDB connection error:'))

const tireSeed = async () => {
	try {
		const entry = await Levels.findOne({ name: 'Entry' })
		const intermediate = await Levels.findOne({ name: 'Intermediate' })
		const pro = await Levels.findOne({ name: 'Pro' })

		const bikeTires = [
			{
				name: 'SES Road Tire',
				brand: 'Enve',
				description:
					'SES Road Tires are proven in CFD and the wind tunnel to reduce drag, and are constructed to deliver rolling efficiency, durability, and a confidence inspiring ride - regardless of the weather.',
				image:
					'https://enve.com/cdn/shop/products/SESTanTire29_ThreeQuarter_1-1.jpg?v=1683741795&width=1800',
				color: 'Tan',
				level: [pro._id],
				price: '$75',
			},
			{
				name: 'Corsa PRO',
				brand: 'Vittoria',
				description: `Tubeless-ready clincher offering grip, puncture resistance, low rolling resistance, ideal for diverse road conditions.`,
				image:
					'https://vittoria.com/cdn/shop/files/corsa-pro-road-pro-competition-tubeless-ready-1.webp?v=1697534448&width=1600',
				color: 'Tan',
				level: [pro._id],
				price: '$105',
			},
			{
				name: 'Grand Prix 5000 S TR',
				brand: 'Continental',
				description: `Lighter, faster and with stronger sidewalls. Ride faster, more comfortable, and with increased puncture protection.`,
				image:
					'https://www.continental-tires.com/adobe/dynamicmedia/deliver/dm-aid--5307a5c4-7fef-468d-bacf-bd3a32ab8d12/Continental_Grand_Prix_5000_S_TR_ProductPicture_30.webp?preferwebp=true&quality=85&width=950',
				color: 'Black',
				level: [intermediate._id],
				price: '$70',
			},
			{
				name: 'Panaracer Protite',
				brand: 'Panaracer',
				description: `Available in multiple sizes with enhanced puncture resistance, all-around tread patterns in folding or steel bead.`,
				image:
					'https://www.panaracerusa.com/cdn/shop/products/PASELAPRO-A_3ec43c9f-2c58-4e02-8177-9569aa5605d2_1800x1800.jpg?v=1591906857',
				color: 'Tan',
				level: [entry._id],
				price: '$40',
			},
		]

		const createAndSaveTires = async (tire) => {
			try {
				const newTires = new Tires(tire)
				console.log(newTires)
				await newTires.save()
			} catch (error) {
				console.error('Error saving tires:', error)
			}
		}

		for (const tire of bikeTires) {
			await createAndSaveTires(tire)
		}

		console.log('Tire seeding completed')
	} catch (error) {
		console.error('Error seeding tires:', error)
	}
}

module.exports = { tireSeed }
