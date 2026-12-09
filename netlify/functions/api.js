const express = require('express');
const serverless = require('serverless-http');
const { createClient } = require('@supabase/supabase-js');

const app = express();
const router = express.Router();

app.use(express.json());

// ======================================================
// CONEXIÓN A SUPABASE
// ======================================================

const url = process.env.SUPABASE_URL;
const key = process.env.SUPABASE_SECRET_KEY;

const supabase = url && key ? createClient(url, key) : null;

// ======================================================
// ESTADO DE LA API
// ======================================================

router.get('/health', (req, res) => {
  res.json({
    status: 'ok',
    base_de_datos_configurada: Boolean(supabase),
    version: '2',
    endpoints: [
      'categorias',
      'autores',
      'socios',
      'libros',
      'prestamos'
    ]
  });
});

// ======================================================
// CONSULTAR TODAS LAS CATEGORÍAS
// ======================================================

router.get('/categorias', async (req, res) => {
  if (!supabase) {
    return res.status(500).json({
      error: 'Base de datos no configurada'
    });
  }

  const { data, error } = await supabase
    .from('categorias')
    .select('*')
    .order('id');

  if (error) {
    console.error(error);

    return res.status(500).json({
      error: 'No se pudieron consultar las categorías'
    });
  }

  return res.status(200).json(data);
});

// ======================================================
// CONSULTAR TODOS LOS AUTORES
// ======================================================

router.get('/autores', async (req, res) => {
  if (!supabase) {
    return res.status(500).json({
      error: 'Base de datos no configurada'
    });
  }

  const { data, error } = await supabase
    .from('autores')
    .select('*')
    .order('id');

  if (error) {
    console.error(error);

    return res.status(500).json({
      error: 'No se pudieron consultar los autores'
    });
  }

  return res.status(200).json(data);
});

// ======================================================
// CONSULTAR TODOS LOS SOCIOS
// ======================================================

router.get('/socios', async (req, res) => {
  if (!supabase) {
    return res.status(500).json({
      error: 'Base de datos no configurada'
    });
  }

  const { data, error } = await supabase
    .from('socios')
    .select('*')
    .order('id');

  if (error) {
    console.error(error);

    return res.status(500).json({
      error: 'No se pudieron consultar los socios'
    });
  }

  return res.status(200).json(data);
});

// ======================================================
// CONSULTAR LIBROS CON FILTRO OPCIONAL POR CATEGORÍA
// ======================================================

router.get('/libros', async (req, res) => {
  try {
    if (!supabase) {
      return res.status(500).json({
        error: 'Base de datos no configurada'
      });
    }

    const { categoria_id } = req.query;

    let consulta = supabase
      .from('libros')
      .select('*, categorias(nombre), autores(nombre)');

    // Aplicar filtro si se proporciona una categoría
    if (categoria_id !== undefined) {

      if (
        typeof categoria_id !== 'string' ||
        !/^\d+$/.test(categoria_id)
      ) {
        return res.status(400).json({
          error: 'El ID de la categoría debe ser un número entero positivo'
        });
      }

      const idCategoria = Number(categoria_id);

      if (
        !Number.isSafeInteger(idCategoria) ||
        idCategoria <= 0 ||
        idCategoria > 2147483647
      ) {
        return res.status(400).json({
          error: 'ID de categoría incorrecto'
        });
      }

      consulta = consulta.eq(
        'categoria_id',
        idCategoria
      );
    }

    const { data, error } = await consulta.order('id');

    if (error) {
      console.error('Error de Supabase:', error);

      return res.status(500).json({
        error: 'No se pudieron consultar los libros'
      });
    }

    return res.status(200).json(data);

  } catch (error) {
    console.error(error);

    return res.status(500).json({
      error: 'Error inesperado del servidor'
    });
  }
});

// ======================================================
// CONSULTAR UN LIBRO POR SU ID
// ======================================================

router.get('/libros/:id', async (req, res) => {
  try {
    if (!supabase) {
      return res.status(500).json({
        error: 'Base de datos no configurada'
      });
    }

    const id = Number(req.params.id);

    if (
      !Number.isSafeInteger(id) ||
      id <= 0 ||
      id > 2147483647
    ) {
      return res.status(400).json({
        error: 'ID del libro incorrecto'
      });
    }

    const { data, error } = await supabase
      .from('libros')
      .select('*, categorias(nombre), autores(nombre)')
      .eq('id', id)
      .maybeSingle();

    if (error) {
      console.error(error);

      return res.status(500).json({
        error: 'No se pudo consultar el libro'
      });
    }

    if (!data) {
      return res.status(404).json({
        error: 'Libro no encontrado'
      });
    }

    return res.status(200).json(data);

  } catch (error) {
    console.error(error);

    return res.status(500).json({
      error: 'Error inesperado del servidor'
    });
  }
});

// ======================================================
// REGISTRAR UN NUEVO LIBRO
// ======================================================

router.post('/libros', async (req, res) => {
  try {
    if (!supabase) {
      return res.status(500).json({
        error: 'Base de datos no configurada'
      });
    }

    const {
      titulo,
      isbn,
      anio_publicacion,
      ejemplares_disponibles = 1,
      categoria_id,
      autor_id
    } = req.body || {};

    // Validar campos obligatorios

    if (
      typeof titulo !== 'string' ||
      !titulo.trim() ||
      typeof isbn !== 'string' ||
      !isbn.trim() ||
      !Number.isSafeInteger(categoria_id) ||
      categoria_id <= 0 ||
      !Number.isSafeInteger(autor_id) ||
      autor_id <= 0
    ) {
      return res.status(400).json({
        error: 'Datos obligatorios incorrectos'
      });
    }

    // Validar año de publicación

    if (
      anio_publicacion != null &&
      (
        !Number.isInteger(anio_publicacion) ||
        anio_publicacion < 1000 ||
        anio_publicacion > 2100
      )
    ) {
      return res.status(400).json({
        error: 'Año de publicación incorrecto'
      });
    }

    // Validar ejemplares disponibles

    if (
      !Number.isInteger(ejemplares_disponibles) ||
      ejemplares_disponibles < 0 ||
      ejemplares_disponibles > 2147483647
    ) {
      return res.status(400).json({
        error: 'Cantidad de ejemplares incorrecta'
      });
    }

    // Insertar libro en Supabase

    const { error } = await supabase
      .from('libros')
      .insert({
        titulo: titulo.trim(),
        isbn: isbn.trim(),
        anio_publicacion,
        ejemplares_disponibles,
        categoria_id,
        autor_id
      });

    if (error) {

      // ISBN duplicado

      if (error.code === '23505') {
        return res.status(409).json({
          error: 'El ISBN ya está registrado'
        });
      }

      // Autor o categoría inexistente

      if (error.code === '23503') {
        return res.status(400).json({
          error: 'El autor o la categoría no existen'
        });
      }

      console.error('Error de Supabase:', error);

      return res.status(500).json({
        error: 'No se pudo registrar el libro'
      });
    }

    return res.status(201).json({
      mensaje: 'Libro registrado correctamente'
    });

  } catch (error) {
    console.error(error);

    return res.status(500).json({
      error: 'Error inesperado del servidor'
    });
  }
});

// ======================================================
// MODIFICAR UN LIBRO EXISTENTE
// ======================================================

router.put('/libros/:id', async (req, res) => {
  try {
    if (!supabase) {
      return res.status(500).json({
        error: 'Base de datos no configurada'
      });
    }

    const id = Number(req.params.id);

    const {
      titulo,
      isbn,
      anio_publicacion,
      ejemplares_disponibles,
      categoria_id,
      autor_id
    } = req.body || {};

    // Validar identificador

    if (
      !Number.isSafeInteger(id) ||
      id <= 0 ||
      id > 2147483647
    ) {
      return res.status(400).json({
        error: 'ID del libro incorrecto'
      });
    }

    // Validar campos obligatorios

    if (
      typeof titulo !== 'string' ||
      !titulo.trim() ||
      typeof isbn !== 'string' ||
      !isbn.trim() ||
      !Number.isSafeInteger(categoria_id) ||
      categoria_id <= 0 ||
      !Number.isSafeInteger(autor_id) ||
      autor_id <= 0
    ) {
      return res.status(400).json({
        error: 'Datos obligatorios incorrectos'
      });
    }

    // Validar año de publicación

    if (
      anio_publicacion != null &&
      (
        !Number.isInteger(anio_publicacion) ||
        anio_publicacion < 1000 ||
        anio_publicacion > 2100
      )
    ) {
      return res.status(400).json({
        error: 'Año de publicación incorrecto'
      });
    }

    // Validar ejemplares disponibles

    if (
      !Number.isInteger(ejemplares_disponibles) ||
      ejemplares_disponibles < 0 ||
      ejemplares_disponibles > 2147483647
    ) {
      return res.status(400).json({
        error: 'Cantidad de ejemplares incorrecta'
      });
    }

    // Actualizar libro

    const { error, count } = await supabase
      .from('libros')
      .update({
        titulo: titulo.trim(),
        isbn: isbn.trim(),
        anio_publicacion: anio_publicacion ?? null,
        ejemplares_disponibles,
        categoria_id,
        autor_id
      }, { count: 'exact' })
      .eq('id', id);

    if (error) {

      if (error.code === '23505') {
        return res.status(409).json({
          error: 'El ISBN ya está registrado'
        });
      }

      if (error.code === '23503') {
        return res.status(400).json({
          error: 'El autor o la categoría no existen'
        });
      }

      console.error('Error de Supabase:', error);

      return res.status(500).json({
        error: 'No se pudo modificar el libro'
      });
    }

    if (count === 0) {
      return res.status(404).json({
        error: 'Libro no encontrado'
      });
    }

    return res.status(200).json({
      mensaje: 'Libro modificado correctamente'
    });

  } catch (error) {
    console.error(error);

    return res.status(500).json({
      error: 'Error inesperado del servidor'
    });
  }
});

// ======================================================
// ELIMINAR UN LIBRO
// ======================================================

router.delete('/libros/:id', async (req, res) => {
  try {
    if (!supabase) {
      return res.status(500).json({
        error: 'Base de datos no configurada'
      });
    }

    const id = Number(req.params.id);

    if (
      !Number.isSafeInteger(id) ||
      id <= 0 ||
      id > 2147483647
    ) {
      return res.status(400).json({
        error: 'ID del libro incorrecto'
      });
    }

    const { error, count } = await supabase
      .from('libros')
      .delete({ count: 'exact' })
      .eq('id', id);

    if (error) {

      if (error.code === '23503') {
        return res.status(409).json({
          error: 'No se puede eliminar un libro que tiene préstamos registrados'
        });
      }

      console.error('Error de Supabase:', error);

      return res.status(500).json({
        error: 'No se pudo eliminar el libro'
      });
    }

    if (count === 0) {
      return res.status(404).json({
        error: 'Libro no encontrado'
      });
    }

    return res.status(200).json({
      mensaje: 'Libro eliminado correctamente'
    });

  } catch (error) {
    console.error(error);

    return res.status(500).json({
      error: 'Error inesperado del servidor'
    });
  }
});

// ======================================================
// CONSULTAR TODOS LOS PRÉSTAMOS
// ======================================================

router.get('/prestamos', async (req, res) => {
  try {
    if (!supabase) {
      return res.status(500).json({
        error: 'Base de datos no configurada'
      });
    }

    const { data, error } = await supabase
      .from('prestamos')
      .select(`
        *,
        libros(titulo),
        socios(nombre)
      `)
      .order('id');

    if (error) {
      console.error('Error de Supabase:', error);

      return res.status(500).json({
        error: 'No se pudieron consultar los préstamos'
      });
    }

    return res.status(200).json(data);

  } catch (error) {
    console.error(error);

    return res.status(500).json({
      error: 'Error inesperado del servidor'
    });
  }
});

// ======================================================
// REGISTRAR UN NUEVO PRÉSTAMO
// ======================================================

router.post('/prestamos', async (req, res) => {
  try {
    if (!supabase) {
      return res.status(500).json({
        error: 'Base de datos no configurada'
      });
    }

    const { libro_id, socio_id } = req.body || {};

    // Validar datos obligatorios

    if (
      !Number.isSafeInteger(libro_id) ||
      libro_id <= 0 ||
      !Number.isSafeInteger(socio_id) ||
      socio_id <= 0
    ) {
      return res.status(400).json({
        error: 'El libro y el socio son obligatorios'
      });
    }

    // Ejecutar función almacenada en Supabase

    const { data, error } = await supabase.rpc(
      'registrar_prestamo',
      {
        p_libro_id: libro_id,
        p_socio_id: socio_id
      }
    );

    if (error) {

      if (
        error.message === 'El libro no existe' ||
        error.message === 'El socio no existe'
      ) {
        return res.status(404).json({
          error: error.message
        });
      }

      if (
        error.message === 'No hay ejemplares disponibles'
      ) {
        return res.status(409).json({
          error: error.message
        });
      }

      console.error('Error de Supabase:', error);

      return res.status(500).json({
        error: 'No se pudo registrar el préstamo'
      });
    }

    return res.status(201).json({
      mensaje: 'Préstamo registrado correctamente',
      prestamo_id: data
    });

  } catch (error) {
    console.error(error);

    return res.status(500).json({
      error: 'Error inesperado del servidor'
    });
  }
});

// ======================================================
// DEVOLVER UN LIBRO PRESTADO
// ======================================================

router.put('/prestamos/:id/devolver', async (req, res) => {
  try {
    if (!supabase) {
      return res.status(500).json({
        error: 'Base de datos no configurada'
      });
    }

    const id = Number(req.params.id);

    // Validar identificador

    if (
      !Number.isSafeInteger(id) ||
      id <= 0 ||
      id > 2147483647
    ) {
      return res.status(400).json({
        error: 'ID del préstamo incorrecto'
      });
    }

    // Ejecutar función almacenada en Supabase

    const { data, error } = await supabase.rpc(
      'devolver_prestamo',
      {
        p_prestamo_id: id
      }
    );

    if (error) {

      if (error.message === 'El préstamo no existe') {
        return res.status(404).json({
          error: error.message
        });
      }

      if (error.message === 'El préstamo ya fue devuelto') {
        return res.status(409).json({
          error: error.message
        });
      }

      console.error('Error de Supabase:', error);

      return res.status(500).json({
        error: 'No se pudo devolver el préstamo'
      });
    }

    return res.status(200).json({
      mensaje: 'Libro devuelto correctamente',
      prestamo_id: data
    });

  } catch (error) {
    console.error(error);

    return res.status(500).json({
      error: 'Error inesperado del servidor'
    });
  }
});

// ======================================================
// CONFIGURACIÓN DE RUTAS
// ======================================================

app.use('/api/', router);

// Manejo de rutas inexistentes

app.use((req, res) => {
  return res.status(404).json({
    error: 'Ruta no encontrada'
  });
});

// Manejo de errores de la API

app.use((error, req, res, next) => {
  console.error(error);

  if (error.type === 'entity.parse.failed') {
    return res.status(400).json({
      error: 'El formato JSON es incorrecto'
    });
  }

  return res.status(500).json({
    error: 'Error inesperado del servidor'
  });
});

// ======================================================
// EXPORTAR FUNCIÓN PARA NETLIFY
// ======================================================

exports.handler = serverless(app);