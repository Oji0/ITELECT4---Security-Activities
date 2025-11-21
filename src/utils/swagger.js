import swaggerJsdoc from 'swagger-jsdoc';

const options = {
    definition: {
        openapi: '3.0.0',
        info: {
            title: 'My API',
            version: '1.0.0',
            description: 'Professional interactive API documentation',
            description: 'Prince Luis D. Tomilluso · IT4C · ITELECT4'
        },
        servers: [
            {
                url: 'http://localhost:3000/api/v1',
            },
        ],
    },
    apis: ['./src/routes/*.js'], // scan all route files
};

const swaggerSpec = swaggerJsdoc(options);

export default swaggerSpec;