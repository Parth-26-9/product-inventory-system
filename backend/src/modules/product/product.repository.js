import { Product } from './product.model.js';

export const create = (data) => Product.create(data);

export const findByName = (name) => Product.findOne({ name });

export const findManyPaginated = async ({ match = {}, skip = 0, limit = 10 }) => {
  const [items, total] = await Promise.all([
    Product.aggregate([
      { $match: match },
      { $sort: { createdAt: -1 } }, 
      { $skip: skip },
      { $limit: limit },
      {
        $lookup: {
          from: 'categories',
          localField: 'categories',
          foreignField: '_id',
          as: 'categories',
        },
      },
      {
        $project: {
          name: 1,
          description: 1,
          quantity: 1,
          createdAt: 1,
          'categories._id': 1,
          'categories.name': 1,
        },
      },
    ]),
    Product.countDocuments(match),
  ]);

  return { items, total };
};

export const deleteById = (id) => Product.findByIdAndDelete(id);
