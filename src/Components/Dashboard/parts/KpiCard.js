import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowUp, faArrowDown, faMinus } from '@fortawesome/free-solid-svg-icons';
import estilos from '../Dashboard.module.css';
import { variation, variationTone, formatVariation } from '../utils.js';

const TONE_CLASS = { good: estilos.deltaGood, bad: estilos.deltaBad, neutral: estilos.deltaNeutral };
const TONE_ICON = { good: null, bad: null, neutral: faMinus };

/**
 * Indicador principal (stat tile): valor, variação contra o período anterior e um complemento.
 * `inverse` indica que subir é ruim (ex.: despesas pagas).
 */
const KpiCard = ({ label, value, icon, current, previous, inverse = false, footer, loading }) => {
    const delta = previous === undefined ? undefined : variation(current, previous);
    const tone = variationTone(delta, inverse);
    const arrow = delta > 0 ? faArrowUp : delta < 0 ? faArrowDown : TONE_ICON[tone];

    return (
        <div className={estilos.kpi} aria-busy={loading ? 'true' : 'false'}>
            <div className={estilos.kpiHeader}>
                <span>{label}</span>
                {icon && <span className={estilos.kpiIcon} aria-hidden="true"><FontAwesomeIcon icon={icon} /></span>}
            </div>

            {loading
                ? <div className={estilos.skeleton} style={{ height: 30, width: '70%' }} />
                : <div className={estilos.kpiValue} title={typeof value === 'string' ? value : undefined}>{value}</div>}

            <div className={estilos.kpiFooter}>
                {delta !== undefined && !loading && (
                    delta === null
                        ? <span className={`${estilos.delta} ${estilos.deltaNeutral}`}>sem base anterior</span>
                        : (
                            <span
                                className={`${estilos.delta} ${TONE_CLASS[tone]}`}
                                title="Comparado ao período anterior de mesma duração"
                            >
                                {arrow && <FontAwesomeIcon icon={arrow} size="xs" />}
                                {formatVariation(delta)}
                            </span>
                        )
                )}
                {delta !== undefined && !loading && <span>vs. período anterior</span>}
                {footer && <span className="w-100">{footer}</span>}
            </div>
        </div>
    );
};

export default KpiCard;
