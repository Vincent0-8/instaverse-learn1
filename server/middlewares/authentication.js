import jwt from 'jsonwebtoken';

// note: req, res, next adalah parameter yang wajib ada di middleware
// req adalah request dari client
// res adalah response dari server
// next adalah function yang akan memanggil middleware selanjutnya
const authentication = async (req, res, next) => {

    try {
        // note, token dan split(' ')[1] adalah untuk memisahkan token dari req.headers.authorization
        // karena req.headers.authorization adalah string, contohnya "Bearer TOKEN"
        // jadi kita perlu memisahkan token dari string tersebut
        // contohnya Bearer (spasi) TOKEN
        // jadi index 0 adalah Bearer
        // jadi index 1 adalah TOKEN
        
        const token = req.headers.authorization.split(' ')[1];

        if (token) {
            let decodedData = jwt.verify(token, "1234");

            req.userId = decodedData?.id;
        }

        next();

    } catch (error) {
        console.log(error);
    }

};

export default authentication;
