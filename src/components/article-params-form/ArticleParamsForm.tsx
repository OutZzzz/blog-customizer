import { ArrowButton } from 'src/ui/arrow-button';
import { Button } from 'src/ui/button';

import styles from './ArticleParamsForm.module.scss';
import { CSSProperties, useRef, useState } from 'react';
import clsx from 'clsx';
import { Select } from 'src/ui/select';
import { RadioGroup } from 'src/ui/radio-group';
import { Separator } from 'src/ui/separator';
import { Text } from 'src/ui/text';
import {
	fontFamilyOptions,
	fontSizeOptions,
	fontColors,
	backgroundColors,
	contentWidthArr,
} from 'src/constants/articleProps';
import { useOutsideClickClose } from 'src/ui/select/hooks/useOutsideClickClose';

type ArticleParamsFormProps = {
	defaultStyle: CSSProperties;
	onApply: (styles: CSSProperties) => void;
};

export const ArticleParamsForm = ({
	onApply,
	defaultStyle,
}: ArticleParamsFormProps) => {
	const containerFormRef = useRef(null);

	const [value, setValue] = useState<boolean>(false);
	const [selectedDropDownFonts, setSelectedDropDownFonts] = useState(
		fontFamilyOptions[0]
	);
	const [selectedRadioFontSize, setSelectedRadioFontSize] = useState(
		fontSizeOptions[0]
	);
	const [selectedDropDownFontColours, setSelectedDropDownFontColour] = useState(
		fontColors[0]
	);
	const [selectedDropDownBackground, setSelectedDropDownBackground] = useState(
		backgroundColors[0]
	);
	const [selectedDropDownContentWidth, setselectedDropDownContentWidth] =
		useState(contentWidthArr[0]);

	const updateStyle: React.FormEventHandler<HTMLFormElement> = (e) => {
		e.preventDefault();

		const formProps = {
			'--font-family': selectedDropDownFonts.value,
			'--font-size': selectedRadioFontSize.value,
			'--font-color': selectedDropDownFontColours.value,
			'--bg-color': selectedDropDownBackground.value,
			'--container-width': selectedDropDownContentWidth.value,
		} as CSSProperties;

		onApply(formProps);
	};

	useOutsideClickClose({
		isOpen: value,
		rootRef: containerFormRef,
		onChange: setValue,
	});

	const resetStyle: React.FormEventHandler<HTMLFormElement> = () => {
		setSelectedDropDownFonts(fontFamilyOptions[0]);
		setSelectedRadioFontSize(fontSizeOptions[0]);
		setSelectedDropDownFontColour(fontColors[0]);
		setSelectedDropDownBackground(backgroundColors[0]);
		setselectedDropDownContentWidth(contentWidthArr[0]);
		onApply(defaultStyle);
	};

	return (
		<>
			<ArrowButton
				isOpen={value}
				onClick={() => {
					setValue(value === false ? true : false);
				}}
			/>
			<aside
				className={clsx(styles.container, { [styles.container_open]: value })}
				ref={containerFormRef}>
				<form
					className={styles.form}
					onSubmit={updateStyle}
					onReset={resetStyle}>
					<div className={styles.topContainer}>
						<Text as='h2' size={31} weight={800} uppercase>
							Задайте параметры
						</Text>
						<Select
							title='Шрифт'
							selected={selectedDropDownFonts}
							options={fontFamilyOptions}
							onChange={setSelectedDropDownFonts}
						/>
						<RadioGroup
							title='Размер шрифта'
							name='fontSizeRadio'
							selected={selectedRadioFontSize}
							options={fontSizeOptions}
							onChange={setSelectedRadioFontSize}
						/>
						<Select
							title='Цвет Шрифта'
							selected={selectedDropDownFontColours}
							options={fontColors}
							onChange={setSelectedDropDownFontColour}
						/>
						<Separator />
					</div>
					<div className={styles.middleContainer}>
						<Select
							title='Цвет фона'
							selected={selectedDropDownBackground}
							options={backgroundColors}
							onChange={setSelectedDropDownBackground}
						/>
						<Select
							title='Ширина контента'
							selected={selectedDropDownContentWidth}
							options={contentWidthArr}
							onChange={setselectedDropDownContentWidth}
						/>
					</div>
					<div className={styles.bottomContainer}>
						<Button title='Сбросить' htmlType='reset' type='clear' />
						<Button title='Применить' htmlType='submit' type='apply' />
					</div>
				</form>
			</aside>
		</>
	);
};
